<?php

namespace App\Services\Gaji;

use App\Models\Gaji;
use App\Models\Karyawan;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class GajiService
{
    /**
     * Get all gajis with pagination and search
     */
    public function getAllGajis(int $perPage = 10, ?string $search = null, ?string $bulan = null, ?string $tahun = null): LengthAwarePaginator
    {
        $query = Gaji::with(['karyawan.departemen', 'karyawan.jabatan']);

        if ($search) {
            $query->where(function (Builder $q) use ($search) {
                $q->where('periode', 'like', "%{$search}%")
                    ->orWhere('keterangan', 'like', "%{$search}%")
                    ->orWhereHas('karyawan', function (Builder $karyawanQuery) use ($search) {
                        $karyawanQuery->where('nama', 'like', "%{$search}%")
                            ->orWhere('nip', 'like', "%{$search}%");
                    });
            });
        }

        if ($bulan) {
            $query->where('periode', 'like', "%-{$bulan}");
        }

        if ($tahun) {
            $query->where('periode', 'like', "{$tahun}-%");
        }

        return $query->orderBy('periode', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get gaji by ID
     */
    public function getGajiById(int $id): ?Gaji
    {
        return Gaji::with(['karyawan.departemen', 'karyawan.jabatan'])->find($id);
    }

    /**
     * Get gajis by karyawan ID
     */
    public function getGajisByKaryawanId(int $karyawanId, int $perPage = 10): LengthAwarePaginator
    {
        return Gaji::with(['karyawan.departemen', 'karyawan.jabatan'])
            ->where('karyawan_id', $karyawanId)
            ->orderBy('periode', 'desc')
            ->paginate($perPage);
    }

    /**
     * Create a new gaji
     */
    public function createGaji(array $data): Gaji
    {
        // Calculate total gaji before saving
        $data['total_gaji'] = $this->calculateTotalGaji($data);

        return Gaji::create($data);
    }

    /**
     * Update an existing gaji
     */
    public function updateGaji(int $id, array $data): ?Gaji
    {
        $gaji = $this->getGajiById($id);

        if (!$gaji) {
            return null;
        }

        // Recalculate total gaji if income or deduction fields changed
        if ($this->hasFinancialFieldsChanged($data)) {
            $data['total_gaji'] = $this->calculateTotalGaji(array_merge($gaji->toArray(), $data));
        }

        $gaji->update($data);
        $gaji->refresh();

        return $gaji;
    }

    /**
     * Delete a gaji
     */
    public function deleteGaji(int $id): bool
    {
        $gaji = $this->getGajiById($id);

        if (!$gaji) {
            return false;
        }

        return $gaji->delete();
    }

    /**
     * Bulk create/update gajis for multiple karyawans
     */
    public function generateGajisForPeriode(string $periode, array $karyawanIds = []): array
    {
        $results = [
            'created' => 0,
            'updated' => 0,
            'skipped' => 0,
            'errors' => []
        ];

        // Get karyawans to generate gaji for
        $karyawanQuery = Karyawan::with(['jabatan']);

        if (!empty($karyawanIds)) {
            $karyawanQuery->whereIn('id', $karyawanIds);
        }

        $karyawans = $karyawanQuery->get();

        foreach ($karyawans as $karyawan) {
            try {
                // Check if gaji already exists for this periode
                $existingGaji = Gaji::where('karyawan_id', $karyawan->id)
                    ->where('periode', $periode)
                    ->first();

                if ($existingGaji) {
                    // Skip if already exists
                    $results['skipped']++;
                    continue;
                }

                // Generate gaji data
                $gajiData = $this->generateGajiData($karyawan, $periode);

                // Create gaji record
                Gaji::create($gajiData);
                $results['created']++;

            } catch (\Exception $e) {
                $results['errors'][] = [
                    'karyawan_id' => $karyawan->id,
                    'karyawan_nama' => $karyawan->nama,
                    'error' => $e->getMessage()
                ];
                continue;
            }
        }

        return $results;
    }

    /**
     * Generate gaji data for a karyawan
     */
    public function generateGajiData(Karyawan $karyawan, string $periode): array
    {
        // Base gaji from jabatan
        $gajiPokok = $karyawan->jabatan ? $karyawan->jabatan->gaji_pokok : 0;

        // Default values
        $data = [
            'karyawan_id' => $karyawan->id,
            'periode' => $periode,
            'gaji_pokok' => $gajiPokok,
            'tunjangan_jabatan' => 0,
            'tunjangan_transport' => 0,
            'tunjangan_makan' => 0,
            'tunjangan_lain' => 0,
            'lembur' => 0,
            'pajak' => 0,
            'bpjs_kesehatan' => 0,
            'bpjs_ketenagakerjaan' => 0,
            'potongan_lain' => 0,
            'total_gaji' => 0,
            'status_pembayaran' => 'Pending',
            'keterangan' => 'Gaji otomatis'
        ];

        // Add tunjangan jabatan if applicable
        if ($karyawan->jabatan) {
            $data['tunjangan_jabatan'] = $karyawan->jabatan->gaji_pokok * 0.1; // 10% of base salary
        }

        // Add transport allowance
        $data['tunjangan_transport'] = 500000; // Default Rp 500,000

        // Add meal allowance
        $data['tunjangan_makan'] = 300000; // Default Rp 300,000

        // Calculate BPJS contributions
        $data['bpjs_kesehatan'] = $gajiPokok * 0.04; // 4% of base salary
        $data['bpjs_ketenagakerjaan'] = $gajiPokok * 0.03; // 3% of base salary

        // Calculate tax (PPh 21) - simplified calculation
        $bruto = $this->calculateBrutoGaji($data);
        $data['pajak'] = $this->calculatePph21($bruto);

        // Calculate total gaji
        $data['total_gaji'] = $this->calculateTotalGaji($data);

        return $data;
    }

    /**
     * Calculate total gaji
     */
    private function calculateTotalGaji(array $data): float
    {
        $income = $data['gaji_pokok']
            + $data['tunjangan_jabatan']
            + $data['tunjangan_transport']
            + $data['tunjangan_makan']
            + $data['tunjangan_lain']
            + $data['lembur'];

        $deductions = $data['pajak']
            + $data['bpjs_kesehatan']
            + $data['bpjs_ketenagakerjaan']
            + $data['potongan_lain'];

        return $income - $deductions;
    }

    /**
     * Calculate bruto gaji (before deductions)
     */
    private function calculateBrutoGaji(array $data): float
    {
        return $data['gaji_pokok']
            + $data['tunjangan_jabatan']
            + $data['tunjangan_transport']
            + $data['tunjangan_makan']
            + $data['tunjangan_lain']
            + $data['lembur'];
    }

    /**
     * Calculate PPh 21 (tax) - simplified version
     */
    private function calculatePph21(float $bruto): float
    {
        // Simplified tax brackets (monthly)
        if ($bruto <= 50000000) {
            return $bruto * 0.05; // 5%
        } elseif ($bruto <= 250000000) {
            return ($bruto - 50000000) * 0.15 + 2500000; // 15% + Rp 2,500,000
        } elseif ($bruto <= 500000000) {
            return ($bruto - 250000000) * 0.25 + 32500000; // 25% + Rp 32,500,000
        } else {
            return ($bruto - 500000000) * 0.30 + 95000000; // 30% + Rp 95,000,000
        }
    }

    /**
     * Check if financial fields have changed
     */
    private function hasFinancialFieldsChanged(array $data): bool
    {
        $financialFields = [
            'gaji_pokok',
            'tunjangan_jabatan',
            'tunjangan_transport',
            'tunjangan_makan',
            'tunjangan_lain',
            'lembur',
            'pajak',
            'bpjs_kesehatan',
            'bpjs_ketenagakerjaan',
            'potongan_lain'
        ];

        foreach ($financialFields as $field) {
            if (isset($data[$field])) {
                return true;
            }
        }

        return false;
    }

    /**
     * Mark gaji as paid
     */
    public function markAsPaid(int $id): ?Gaji
    {
        $gaji = $this->getGajiById($id);

        if (!$gaji) {
            return null;
        }

        $gaji->update([
            'status_pembayaran' => 'Dibayar',
            'tanggal_pembayaran' => now()
        ]);

        return $gaji;
    }

    /**
     * Get gaji summary statistics
     */
    public function getSummaryStats(?string $bulan = null, ?string $tahun = null): array
    {
        $query = Gaji::query();

        if ($bulan && $tahun) {
            $query->where('periode', "{$tahun}-{$bulan}");
        } elseif ($tahun) {
            $query->where('periode', 'like', "{$tahun}-%");
        }

        return [
            'total_gaji_dibayar' => $query->sum('total_gaji'),
            'jumlah_karyawan' => $query->count(),
            'status_pembayaran' => $query->select('status_pembayaran', DB::raw('count(*) as count'))
                ->groupBy('status_pembayaran')
                ->pluck('count', 'status_pembayaran')
                ->toArray()
        ];
    }
}
