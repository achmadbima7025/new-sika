<?php

namespace App\Services\Cuti;

use App\Models\Cuti;
use App\Models\Karyawan;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class CutiService
{
    /**
     * Get all cutis with pagination and search
     */
    public function getAllCutis(int $perPage = 10, ?string $search = null, ?string $status = null, ?string $jenis = null, ?string $tanggalMulai = null, ?string $tanggalSelesai = null): LengthAwarePaginator
    {
        $query = Cuti::with(['karyawan.departemen', 'karyawan.jabatan', 'perequest']);

        if ($search) {
            $query->where(function (Builder $q) use ($search) {
                $q->where('keterangan', 'like', "%{$search}%")
                  ->orWhereHas('karyawan', function (Builder $karyawanQuery) use ($search) {
                      $karyawanQuery->where('nama', 'like', "%{$search}%")
                                    ->orWhere('nip', 'like', "%{$search}%");
                  });
            });
        }

        if ($status) {
            $query->where('status', $status);
        }

        if ($jenis) {
            $query->where('jenis_cuti', $jenis);
        }

        if ($tanggalMulai) {
            $query->where('tanggal_mulai', '>=', $tanggalMulai);
        }

        if ($tanggalSelesai) {
            $query->where('tanggal_selesai', '<=', $tanggalSelesai);
        }

        return $query->orderBy('tanggal_pengajuan', 'desc')
                     ->orderBy('created_at', 'desc')
                     ->paginate($perPage);
    }

    /**
     * Get cuti by ID
     */
    public function getCutiById(int $id): ?Cuti
    {
        return Cuti::with(['karyawan.departemen', 'karyawan.jabatan', 'perequest'])->find($id);
    }

    /**
     * Get cutis by karyawan ID
     */
    public function getCutisByKaryawanId(int $karyawanId, int $perPage = 10, ?string $status = null): LengthAwarePaginator
    {
        $query = Cuti::with(['karyawan.departemen', 'karyawan.jabatan', 'perequest'])
                     ->where('karyawan_id', $karyawanId);

        if ($status) {
            $query->where('status', $status);
        }

        return $query->orderBy('tanggal_pengajuan', 'desc')
                     ->paginate($perPage);
    }

    /**
     * Create a new cuti
     */
    public function createCuti(array $data): Cuti
    {
        // Calculate lama_cuti if not provided
        if (!isset($data['lama_cuti'])) {
            $startDate = new \DateTime($data['tanggal_mulai']);
            $endDate = new \DateTime($data['tanggal_selesai']);
            $interval = $startDate->diff($endDate);
            $data['lama_cuti'] = $interval->days + 1; // Include both start and end dates
        }

        // Set tanggal_pengajuan to today if not provided
        if (!isset($data['tanggal_pengajuan'])) {
            $data['tanggal_pengajuan'] = now()->toDateString();
        }

        return Cuti::create($data);
    }

    /**
     * Update an existing cuti
     */
    public function updateCuti(int $id, array $data): ?Cuti
    {
        $cuti = $this->getCutiById($id);

        if (!$cuti) {
            return null;
        }

        // Recalculate lama_cuti if dates are changed
        if ((isset($data['tanggal_mulai']) && $data['tanggal_mulai'] != $cuti->tanggal_mulai) || 
            (isset($data['tanggal_selesai']) && $data['tanggal_selesai'] != $cuti->tanggal_selesai)) {
            
            $startDate = new \DateTime($data['tanggal_mulai'] ?? $cuti->tanggal_mulai);
            $endDate = new \DateTime($data['tanggal_selesai'] ?? $cuti->tanggal_selesai);
            $interval = $startDate->diff($endDate);
            $data['lama_cuti'] = $interval->days + 1;
        }

        $cuti->update($data);
        $cuti->refresh();

        return $cuti;
    }

    /**
     * Delete a cuti
     */
    public function deleteCuti(int $id): bool
    {
        $cuti = $this->getCutiById($id);

        if (!$cuti) {
            return false;
        }

        return $cuti->delete();
    }

    /**
     * Approve a cuti request
     */
    public function approveCuti(int $id, int $approvedBy, ?string $notes = null): ?Cuti
    {
        $cuti = $this->getCutiById($id);

        if (!$cuti) {
            return null;
        }

        // Only allow approval of pending requests
        if ($cuti->status !== 'Diajukan') {
            throw new \Exception('Hanya pengajuan cuti yang masih dalam status "Diajukan" yang dapat disetujui.');
        }

        $cuti->update([
            'status' => 'Disetujui',
            'disetujui_oleh' => $approvedBy,
            'catatan_penolakan' => $notes,
        ]);

        $cuti->refresh();

        return $cuti;
    }

    /**
     * Reject a cuti request
     */
    public function rejectCuti(int $id, int $rejectedBy, string $rejectionNotes): ?Cuti
    {
        $cuti = $this->getCutiById($id);

        if (!$cuti) {
            return null;
        }

        // Only allow rejection of pending requests
        if ($cuti->status !== 'Diajukan') {
            throw new \Exception('Hanya pengajuan cuti yang masih dalam status "Diajukan" yang dapat ditolak.');
        }

        $cuti->update([
            'status' => 'Ditolak',
            'disetujui_oleh' => $rejectedBy,
            'catatan_penolakan' => $rejectionNotes,
        ]);

        $cuti->refresh();

        return $cuti;
    }

    /**
     * Cancel a cuti request
     */
    public function cancelCuti(int $id): ?Cuti
    {
        $cuti = $this->getCutiById($id);

        if (!$cuti) {
            return null;
        }

        // Only allow cancellation of approved or pending requests
        if (!in_array($cuti->status, ['Diajukan', 'Disetujui'])) {
            throw new \Exception('Hanya pengajuan cuti yang dalam status "Diajukan" atau "Disetujui" yang dapat dibatalkan.');
        }

        $cuti->update([
            'status' => 'Dibatalkan',
        ]);

        $cuti->refresh();

        return $cuti;
    }

    /**
     * Get cuti summary statistics
     */
    public function getSummaryStats(?string $tahun = null): array
    {
        $query = Cuti::query();

        if ($tahun) {
            $query->whereYear('tanggal_pengajuan', $tahun);
        }

        return [
            'total_diajukan' => $query->where('status', 'Diajukan')->count(),
            'total_disetujui' => $query->where('status', 'Disetujui')->count(),
            'total_ditolak' => $query->where('status', 'Ditolak')->count(),
            'total_dibatalkan' => $query->where('status', 'Dibatalkan')->count(),
            'total_cuti_tahunan' => $query->where('jenis_cuti', 'Tahunan')->count(),
            'total_cuti_sakit' => $query->where('jenis_cuti', 'Sakit')->count(),
            'total_cuti_lainnya' => $query->whereNotIn('jenis_cuti', ['Tahunan', 'Sakit'])->count(),
        ];
    }

    /**
     * Get cuti quota usage for a karyawan
     */
    public function getKaryawanCutiStats(int $karyawanId, ?string $tahun = null): array
    {
        $query = Cuti::where('karyawan_id', $karyawanId);

        if ($tahun) {
            $query->whereYear('tanggal_mulai', $tahun);
        }

        // Get total approved leave days
        $totalApprovedDays = $query->where('status', 'Disetujui')
                                   ->sum('lama_cuti');

        // Get leave by type
        $cutiByType = $query->where('status', 'Disetujui')
                            ->select('jenis_cuti', DB::raw('SUM(lama_cuti) as total_hari'))
                            ->groupBy('jenis_cuti')
                            ->get()
                            ->pluck('total_hari', 'jenis_cuti')
                            ->toArray();

        return [
            'total_hari_cuti' => $totalApprovedDays,
            'cuti_berdasarkan_jenis' => $cutiByType,
        ];
    }

    /**
     * Check if karyawan has overlapping cuti
     */
    public function hasOverlappingCuti(int $karyawanId, string $startDate, string $endDate, ?int $excludeId = null): bool
    {
        $query = Cuti::where('karyawan_id', $karyawanId)
                    ->where('status', 'Disetujui')
                    ->where('tanggal_mulai', '<=', $endDate)
                    ->where('tanggal_selesai', '>=', $startDate);

        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }

        return $query->exists();
    }

    /**
     * Get upcoming cuti for all karyawans
     */
    public function getUpcomingCutis(int $days = 30): array
    {
        $startDate = now();
        $endDate = now()->addDays($days);

        return Cuti::with(['karyawan.departemen', 'karyawan.jabatan'])
                   ->where('status', 'Disetujui')
                   ->whereBetween('tanggal_mulai', [$startDate, $endDate])
                   ->orderBy('tanggal_mulai')
                   ->get()
                   ->toArray();
    }

    /**
     * Import cuti data from array
     */
    public function importCutis(array $data): array
    {
        $results = [
            'imported' => 0,
            'updated' => 0,
            'skipped' => 0,
            'errors' => []
        ];

        foreach ($data as $row) {
            try {
                $karyawan = Karyawan::where('nip', $row['nip'])->first();
                
                if (!$karyawan) {
                    $results['errors'][] = [
                        'nip' => $row['nip'],
                        'error' => 'Karyawan dengan NIP tersebut tidak ditemukan'
                    ];
                    continue;
                }

                // Check if cuti already exists
                $existingCuti = Cuti::where('karyawan_id', $karyawan->id)
                                   ->where('tanggal_mulai', $row['tanggal_mulai'])
                                   ->where('tanggal_selesai', $row['tanggal_selesai'])
                                   ->first();

                if ($existingCuti) {
                    // Update existing
                    $existingCuti->update([
                        'jenis_cuti' => $row['jenis_cuti'] ?? 'Tahunan',
                        'lama_cuti' => $row['lama_cuti'] ?? 1,
                        'keterangan' => $row['keterangan'] ?? null,
                        'status' => $row['status'] ?? 'Diajukan',
                        'tanggal_pengajuan' => $row['tanggal_pengajuan'] ?? now()->toDateString(),
                        'disetujui_oleh' => $row['disetujui_oleh'] ?? null,
                        'catatan_penolakan' => $row['catatan_penolakan'] ?? null,
                    ]);
                    
                    $results['updated']++;
                } else {
                    // Create new
                    Cuti::create([
                        'karyawan_id' => $karyawan->id,
                        'jenis_cuti' => $row['jenis_cuti'] ?? 'Tahunan',
                        'tanggal_mulai' => $row['tanggal_mulai'],
                        'tanggal_selesai' => $row['tanggal_selesai'],
                        'lama_cuti' => $row['lama_cuti'] ?? 1,
                        'keterangan' => $row['keterangan'] ?? null,
                        'status' => $row['status'] ?? 'Diajukan',
                        'tanggal_pengajuan' => $row['tanggal_pengajuan'] ?? now()->toDateString(),
                        'disetujui_oleh' => $row['disetujui_oleh'] ?? null,
                        'catatan_penolakan' => $row['catatan_penolakan'] ?? null,
                    ]);
                    
                    $results['imported']++;
                }

            } catch (\Exception $e) {
                $results['errors'][] = [
                    'nip' => $row['nip'] ?? 'Unknown',
                    'tanggal_mulai' => $row['tanggal_mulai'] ?? 'Unknown',
                    'error' => $e->getMessage()
                ];
            }
        }

        return $results;
    }
}