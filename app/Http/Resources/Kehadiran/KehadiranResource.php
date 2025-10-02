<?php

namespace App\Http\Resources\Kehadiran;

use Illuminate\Http\Resources\Json\JsonResource;

class KehadiranResource extends JsonResource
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
            'karyawan_id' => $this->karyawan_id,
            'tanggal' => $this->tanggal,
            'jam_masuk' => $this->jam_masuk,
            'jam_keluar' => $this->jam_keluar,
            'status_kehadiran' => $this->status_kehadiran,
            'keterangan' => $this->keterangan,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'karyawan' => $this->whenLoaded('karyawan', function () {
                return [
                    'id' => $this->karyawan->id,
                    'nip' => $this->karyawan->nip,
                    'nama' => $this->karyawan->nama,
                    'jabatan' => $this->karyawan->jabatan ? [
                        'id' => $this->karyawan->jabatan->id,
                        'nama' => $this->karyawan->jabatan->nama,
                    ] : null,
                    'departemen' => $this->karyawan->departemen ? [
                        'id' => $this->karyawan->departemen->id,
                        'nama' => $this->karyawan->departemen->nama,
                        'kode' => $this->karyawan->departemen->kode,
                    ] : null,
                ];
            }),
        ];
    }
}