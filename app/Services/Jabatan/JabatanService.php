<?php

namespace App\Services\Jabatan;

use App\Models\Jabatan;
use App\Models\Departemen;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;

class JabatanService
{
    /**
     * Get all jabatans with pagination and search
     */
    public function getAllJabatans(int $perPage = 10, ?string $search = null): LengthAwarePaginator
    {
        $query = Jabatan::with('departemen');

        if ($search) {
            $query->where(function (Builder $q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('kode', 'like', "%{$search}%")
                    ->orWhere('deskripsi', 'like', "%{$search}%")
                    ->orWhereHas('departemen', function (Builder $departemenQuery) use ($search) {
                        $departemenQuery->where('nama', 'like', "%{$search}%");
                    });
            });
        }

        return $query->orderBy('nama')->paginate($perPage);
    }

    /**
     * Get jabatan by ID
     */
    public function getJabatanById(int $id): ?Jabatan
    {
        return Jabatan::with('departemen')->find($id);
    }

    /**
     * Create a new jabatan
     */
    public function createJabatan(array $data): Jabatan
    {
        return Jabatan::create($data);
    }

    /**
     * Update an existing jabatan
     */
    public function updateJabatan(int $id, array $data): ?Jabatan
    {
        $jabatan = $this->getJabatanById($id);

        if (!$jabatan) {
            return null;
        }

        $jabatan->update($data);
        $jabatan->refresh();

        return $jabatan;
    }

    /**
     * Delete a jabatan
     */
    public function deleteJabatan(int $id): bool
    {
        $jabatan = $this->getJabatanById($id);

        if (!$jabatan) {
            return false;
        }

        return $jabatan->delete();
    }

    /**
     * Get all departemens for selection dropdown
     */
    public function getAllDepartemensForSelection(): array
    {
        return Departemen::select('id', 'nama', 'kode')->orderBy('nama')->get()->toArray();
    }
}
