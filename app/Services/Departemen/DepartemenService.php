<?php

namespace App\Services\Departemen;

use App\Models\Departemen;
use App\Services\Karyawan\KaryawanService;
use Illuminate\Support\Facades\DB;
use Illuminate\Pagination\LengthAwarePaginator;

class DepartemenService
{
    protected KaryawanService $karyawanService;

    public function __construct(KaryawanService $karyawanService)
    {
        $this->karyawanService = $karyawanService;
    }
    /**
     * Get all departemens with pagination
     *
     * @param int $perPage
     * @param string|null $search
     * @return LengthAwarePaginator
     */
    public function getAllDepartemens(int $perPage = 10, string $search = null): LengthAwarePaginator
    {
        $query = Departemen::with(['kepalaDepartemen'])->withCount(['jabatans', 'karyawans']);

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                  ->orWhere('kode', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%");
            });
        }

        return $query->orderBy('nama')->paginate($perPage);
    }

    /**
     * Get departemen by ID
     *
     * @param int $id
     * @return Departemen|null
     */
    public function getDepartemenById(int $id): ?Departemen
    {
        return Departemen::with(['kepalaDepartemen', 'jabatans', 'karyawans'])->withCount(['jabatans', 'karyawans'])->find($id);
    }

    /**
     * Create new departemen
     *
     * @param array $data
     * @return Departemen
     */
    public function createDepartemen(array $data): Departemen
    {
        return DB::transaction(function () use ($data) {
            return Departemen::create($data);
        });
    }

    /**
     * Update existing departemen
     *
     * @param int $id
     * @param array $data
     * @return Departemen|null
     */
    public function updateDepartemen(int $id, array $data): ?Departemen
    {
        $departemen = $this->getDepartemenById($id);

        if (!$departemen) {
            return null;
        }

        return DB::transaction(function () use ($departemen, $data) {
            $departemen->update($data);
            return $departemen->refresh();
        });
    }

    /**
     * Delete departemen
     *
     * @param int $id
     * @return bool
     */
    public function deleteDepartemen(int $id): bool
    {
        $departemen = $this->getDepartemenById($id);

        if (!$departemen) {
            return false;
        }

        return DB::transaction(function () use ($departemen) {
            return $departemen->delete();
        });
    }

    /**
     * Get all karyawans for selection dropdown
     *
     * @return array
     */
    public function getAllKaryawansForSelection(): array
    {
        return $this->karyawanService->getAllKaryawanForSelection();
    }
}