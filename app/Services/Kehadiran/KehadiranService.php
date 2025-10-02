<?php

namespace App\Services\Kehadiran;

use App\Models\Kehadiran;
use App\Models\Karyawan;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class KehadiranService
{
    /**
     * Get all kehadirans with pagination and search
     */
    public function getAllKehadirans(int $perPage = 10, ?string $search = null, ?string $tanggal = null, ?string $bulan = null, ?string $tahun = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Kehadiran::with(['karyawan.departemen', 'karyawan.jabatan']);

        if ($search) {
            $query->where(function (Builder $q) use ($search) {
                $q->where('keterangan', 'like', "%{$search}%")
                  ->orWhereHas('karyawan', function (Builder $karyawanQuery) use ($search) {
                      $karyawanQuery->where('nama', 'like', "%{$search}%")
                                    ->orWhere('nip', 'like', "%{$search}%");
                  });
            });
        }

        if ($tanggal) {
            $query->where('tanggal', $tanggal);
        }

        if ($bulan) {
            $query->whereMonth('tanggal', $bulan);
        }

        if ($tahun) {
            $query->whereYear('tanggal', $tahun);
        }

        if ($status) {
            $query->where('status_kehadiran', $status);
        }

        return $query->orderBy('tanggal', 'desc')
                     ->orderBy('created_at', 'desc')
                     ->paginate($perPage);
    }

    /**
     * Get kehadiran by ID
     */
    public function getKehadiranById(int $id): ?Kehadiran
    {
        return Kehadiran::with(['karyawan.departemen', 'karyawan.jabatan'])->find($id);
    }

    /**
     * Get kehadirans by karyawan ID
     */
    public function getKehadiransByKaryawanId(int $karyawanId, int $perPage = 10, ?string $bulan = null, ?string $tahun = null): LengthAwarePaginator
    {
        $query = Kehadiran::with(['karyawan.departemen', 'karyawan.jabatan'])
                          ->where('karyawan_id', $karyawanId);

        if ($bulan) {
            $query->whereMonth('tanggal', $bulan);
        }

        if ($tahun) {
            $query->whereYear('tanggal', $tahun);
        }

        return $query->orderBy('tanggal', 'desc')
                     ->paginate($perPage);
    }

    /**
     * Create a new kehadiran
     */
    public function createKehadiran(array $data): Kehadiran
    {
        // Validate that karyawan_id and tanggal combination is unique
        $existing = Kehadiran::where('karyawan_id', $data['karyawan_id'])
                             ->where('tanggal', $data['tanggal'])
                             ->first();

        if ($existing) {
            throw new \Exception('Kehadiran untuk karyawan ini pada tanggal tersebut sudah ada.');
        }

        return Kehadiran::create($data);
    }

    /**
     * Update an existing kehadiran
     */
    public function updateKehadiran(int $id, array $data): ?Kehadiran
    {
        $kehadiran = $this->getKehadiranById($id);

        if (!$kehadiran) {
            return null;
        }

        // Check if we're changing the date and if there's already a record for that date
        if (isset($data['tanggal']) && $data['tanggal'] != $kehadiran->tanggal) {
            $existing = Kehadiran::where('karyawan_id', $kehadiran->karyawan_id)
                                 ->where('tanggal', $data['tanggal'])
                                 ->where('id', '!=', $id)
                                 ->first();

            if ($existing) {
                throw new \Exception('Kehadiran untuk karyawan ini pada tanggal tersebut sudah ada.');
            }
        }

        $kehadiran->update($data);
        $kehadiran->refresh();

        return $kehadiran;
    }

    /**
     * Delete a kehadiran
     */
    public function deleteKehadiran(int $id): bool
    {
        $kehadiran = $this->getKehadiranById($id);

        if (!$kehadiran) {
            return false;
        }

        return $kehadiran->delete();
    }

    /**
     * Bulk create kehadirans for multiple karyawans
     */
    public function generateKehadiransForDate(string $tanggal, array $karyawanIds = [], ?string $status = 'Alpa'): array
    {
        $results = [
            'created' => 0,
            'skipped' => 0,
            'errors' => []
        ];

        // Get karyawans to generate kehadiran for
        $karyawanQuery = Karyawan::query();
        
        if (!empty($karyawanIds)) {
            $karyawanQuery->whereIn('id', $karyawanIds);
        }
        
        $karyawans = $karyawanQuery->get();

        foreach ($karyawans as $karyawan) {
            try {
                // Check if kehadiran already exists for this date
                $existingKehadiran = Kehadiran::where('karyawan_id', $karyawan->id)
                                             ->where('tanggal', $tanggal)
                                             ->first();

                if ($existingKehadiran) {
                    // Skip if already exists
                    $results['skipped']++;
                    continue;
                }

                // Create kehadiran record
                Kehadiran::create([
                    'karyawan_id' => $karyawan->id,
                    'tanggal' => $tanggal,
                    'status_kehadiran' => $status,
                    'keterangan' => 'Absen otomatis'
                ]);
                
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
     * Get kehadiran summary statistics
     */
    public function getSummaryStats(?string $bulan = null, ?string $tahun = null): array
    {
        $query = Kehadiran::query();

        if ($bulan && $tahun) {
            $query->whereMonth('tanggal', $bulan)
                  ->whereYear('tanggal', $tahun);
        } elseif ($tahun) {
            $query->whereYear('tanggal', $tahun);
        }

        return [
            'total_hadir' => $query->where('status_kehadiran', 'Hadir')->count(),
            'total_izin' => $query->where('status_kehadiran', 'Izin')->count(),
            'total_sakit' => $query->where('status_kehadiran', 'Sakit')->count(),
            'total_alpa' => $query->where('status_kehadiran', 'Alpa')->count(),
            'total_cuti' => $query->where('status_kehadiran', 'Cuti')->count(),
            'total_karyawan' => $query->distinct('karyawan_id')->count('karyawan_id'),
        ];
    }

    /**
     * Get attendance report by department
     */
    public function getReportByDepartment(?string $bulan = null, ?string $tahun = null): array
    {
        $query = Kehadiran::with(['karyawan.departemen']);

        if ($bulan && $tahun) {
            $query->whereMonth('tanggal', $bulan)
                  ->whereYear('tanggal', $tahun);
        } elseif ($tahun) {
            $query->whereYear('tanggal', $tahun);
        }

        return $query->select('kehadirans.*')
                    ->join('karyawans', 'kehadirans.karyawan_id', '=', 'karyawans.id')
                    ->join('departemens', 'karyawans.departemen_id', '=', 'departemens.id')
                    ->select(
                        'departemens.nama as departemen_nama',
                        'departemens.kode as departemen_kode',
                        DB::raw('COUNT(CASE WHEN status_kehadiran = "Hadir" THEN 1 END) as hadir'),
                        DB::raw('COUNT(CASE WHEN status_kehadiran = "Izin" THEN 1 END) as izin'),
                        DB::raw('COUNT(CASE WHEN status_kehadiran = "Sakit" THEN 1 END) as sakit'),
                        DB::raw('COUNT(CASE WHEN status_kehadiran = "Alpa" THEN 1 END) as alpa'),
                        DB::raw('COUNT(CASE WHEN status_kehadiran = "Cuti" THEN 1 END) as cuti'),
                        DB::raw('COUNT(*) as total')
                    )
                    ->groupBy('departemens.id', 'departemens.nama', 'departemens.kode')
                    ->get()
                    ->toArray();
    }

    /**
     * Import attendance data from array
     */
    public function importKehadirans(array $data): array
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

                // Check if kehadiran already exists
                $existingKehadiran = Kehadiran::where('karyawan_id', $karyawan->id)
                                             ->where('tanggal', $row['tanggal'])
                                             ->first();

                if ($existingKehadiran) {
                    // Update existing
                    $existingKehadiran->update([
                        'jam_masuk' => $row['jam_masuk'] ?? null,
                        'jam_keluar' => $row['jam_keluar'] ?? null,
                        'status_kehadiran' => $row['status_kehadiran'] ?? 'Alpa',
                        'keterangan' => $row['keterangan'] ?? null,
                    ]);
                    
                    $results['updated']++;
                } else {
                    // Create new
                    Kehadiran::create([
                        'karyawan_id' => $karyawan->id,
                        'tanggal' => $row['tanggal'],
                        'jam_masuk' => $row['jam_masuk'] ?? null,
                        'jam_keluar' => $row['jam_keluar'] ?? null,
                        'status_kehadiran' => $row['status_kehadiran'] ?? 'Alpa',
                        'keterangan' => $row['keterangan'] ?? null,
                    ]);
                    
                    $results['imported']++;
                }

            } catch (\Exception $e) {
                $results['errors'][] = [
                    'nip' => $row['nip'] ?? 'Unknown',
                    'tanggal' => $row['tanggal'] ?? 'Unknown',
                    'error' => $e->getMessage()
                ];
            }
        }

        return $results;
    }
}