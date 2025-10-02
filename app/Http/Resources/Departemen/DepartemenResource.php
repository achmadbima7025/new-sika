<?php

namespace App\Http\Resources\Departemen;

use Illuminate\Http\Resources\Json\JsonResource;

class DepartemenResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'nama' => $this->nama,
            'kode' => $this->kode,
            'deskripsi' => $this->deskripsi,
            'kepala_departemen_id' => $this->kepala_departemen_id,
            'kepala_departemen' => $this->whenLoaded('kepalaDepartemen', function () {
                return $this->kepalaDepartemen ? [
                    'id' => $this->kepalaDepartemen->id,
                    'nama' => $this->kepalaDepartemen->nama,
                    'nip' => $this->kepalaDepartemen->nip,
                ] : null;
            }),
            'jumlah_jabatan' => $this->jabatans_count ?? 0,
            'jumlah_karyawan' => $this->karyawans_count ?? 0,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}