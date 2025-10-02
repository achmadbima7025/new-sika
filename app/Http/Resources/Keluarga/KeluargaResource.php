<?php

namespace App\Http\Resources\Keluarga;

use Illuminate\Http\Resources\Json\JsonResource;

class KeluargaResource extends JsonResource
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
            'nama' => $this->nama,
            'hubungan' => $this->hubungan,
            'tgl_lahir' => $this->tgl_lahir?->format('Y-m-d'),
            'pekerjaan' => $this->pekerjaan,
            'status_tanggungan' => $this->status_tanggungan,
            'file_ktp' => $this->file_ktp,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}