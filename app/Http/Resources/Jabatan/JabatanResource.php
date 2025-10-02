<?php

namespace App\Http\Resources\Jabatan;

use Illuminate\Http\Resources\Json\JsonResource;

class JabatanResource extends JsonResource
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
            'gaji_pokok' => $this->gaji_pokok,
            'departemen_id' => $this->departemen_id,
            'departemen' => $this->whenLoaded('departemen', function () {
                return [
                    'id' => $this->departemen->id,
                    'nama' => $this->departemen->nama,
                    'kode' => $this->departemen->kode,
                ];
            }),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}