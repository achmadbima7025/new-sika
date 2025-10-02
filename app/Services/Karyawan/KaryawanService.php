<?php

namespace App\Services\Karyawan;

use App\Models\Karyawan;
use Illuminate\Support\Facades\DB;
use Illuminate\Pagination\LengthAwarePaginator;

class KaryawanService
{
    /**
     * Get all karyawan with pagination
     *
     * @param int $perPage
     * @param string|null $search
     * @return LengthAwarePaginator
     */
    public function getAllKaryawan(int $perPage = 10, string $search = null): LengthAwarePaginator
    {
        $query = Karyawan::with(['departemen', 'jabatan', 'user']);

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                  ->orWhere('nip', 'like', "%{$search}%")
                  ->orWhere('nik', 'like', "%{$search}%")
                  ->orWhereHas('departemen', function ($deptQuery) use ($search) {
                      $deptQuery->where('nama', 'like', "%{$search}%");
                  })
                  ->orWhereHas('jabatan', function ($jabatanQuery) use ($search) {
                      $jabatanQuery->where('nama', 'like', "%{$search}%");
                  });
            });
        }

        return $query->orderBy('nama')->paginate($perPage);
    }

    /**
     * Get karyawan by ID
     *
     * @param int $id
     * @return Karyawan|null
     */
    public function getKaryawanById(int $id): ?Karyawan
    {
        return Karyawan::with(['departemen', 'jabatan', 'user', 'atasanLangsung'])->find($id);
    }

    /**
     * Create new karyawan
     *
     * @param array $data
     * @return Karyawan
     */
    public function createKaryawan(array $data): Karyawan
    {
        return DB::transaction(function () use ($data) {
            // Generate NIP automatically if not provided
            if (!isset($data['nip']) || empty($data['nip'])) {
                $data['nip'] = $this->generateUniqueNIP();
            }
            
            return Karyawan::create($data);
        });
    }
    
    /**
     * Generate a unique NIP (Nomor Induk Pegawai)
     *
     * @return string
     */
    private function generateUniqueNIP(): string
    {
        // Format: KAR-[YEAR]-[INCREMENTAL_NUMBER]
        $year = date('Y');
        $prefix = "KAR-{$year}";
        
        // Find the highest existing number for this year
        $latestKaryawan = Karyawan::where('nip', 'like', "{$prefix}-%")
            ->orderBy('nip', 'desc')
            ->first();
        
        $nextNumber = 1;
        if ($latestKaryawan) {
            // Extract the number from the NIP
            $parts = explode('-', $latestKaryawan->nip);
            if (isset($parts[2])) {
                $nextNumber = (int)$parts[2] + 1;
            }
        }
        
        // Format the number with leading zeros (e.g., 0001, 0002, etc.)
        $formattedNumber = str_pad($nextNumber, 4, '0', STR_PAD_LEFT);
        
        return "{$prefix}-{$formattedNumber}";
    }

    /**
     * Update existing karyawan
     *
     * @param int $id
     * @param array $data
     * @return Karyawan|null
     */
    public function updateKaryawan(int $id, array $data): ?Karyawan
    {
        $karyawan = $this->getKaryawanById($id);

        if (!$karyawan) {
            return null;
        }

        return DB::transaction(function () use ($karyawan, $data) {
            // Prevent NIP from being set to null/empty
            if (isset($data['nip']) && (is_null($data['nip']) || empty($data['nip']))) {
                unset($data['nip']);
            }
            
            $karyawan->update($data);
            return $karyawan->refresh();
        });
    }

    /**
     * Delete karyawan
     *
     * @param int $id
     * @return bool
     */
    public function deleteKaryawan(int $id): bool
    {
        $karyawan = $this->getKaryawanById($id);

        if (!$karyawan) {
            return false;
        }

        return DB::transaction(function () use ($karyawan) {
            return $karyawan->delete();
        });
    }

    /**
     * Get karyawan by status
     *
     * @param string $status
     * @param int $perPage
     * @return LengthAwarePaginator
     */
    public function getKaryawanByStatus(string $status, int $perPage = 10): LengthAwarePaginator
    {
        return Karyawan::with(['departemen', 'jabatan'])
            ->where('status_karyawan', $status)
            ->orderBy('nama')
            ->paginate($perPage);
    }

    /**
     * Get karyawan by departemen
     *
     * @param int $departemenId
     * @param int $perPage
     * @return LengthAwarePaginator
     */
    public function getKaryawanByDepartemen(int $departemenId, int $perPage = 10): LengthAwarePaginator
    {
        return Karyawan::with(['departemen', 'jabatan'])
            ->where('departemen_id', $departemenId)
            ->orderBy('nama')
            ->paginate($perPage);
    }

    /**
     * Get all karyawans for selection dropdown
     *
     * @return array
     */
    public function getAllKaryawanForSelection(): array
    {
        return Karyawan::select('id', 'nip', 'nama')
            ->orderBy('nama')
            ->get()
            ->map(function ($karyawan) {
                return [
                    'id' => $karyawan->id,
                    'nip' => $karyawan->nip,
                    'nama' => $karyawan->nama,
                ];
            })
            ->toArray();
    }

    /**
     * Search karyawans for selection dropdown
     * 
     * @param string $search
     * @return array
     */
    public function searchKaryawanForSelection(string $search = ''): array
    {
        $query = Karyawan::select('id', 'nip', 'nama');

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                  ->orWhere('nip', 'like', "%{$search}%");
            });
        }

        return $query->orderBy('nama')
            ->limit(50) // Limit results for performance
            ->get()
            ->map(function ($karyawan) {
                return [
                    'id' => $karyawan->id,
                    'nip' => $karyawan->nip,
                    'nama' => $karyawan->nama,
                ];
            })
            ->toArray();
    }
}