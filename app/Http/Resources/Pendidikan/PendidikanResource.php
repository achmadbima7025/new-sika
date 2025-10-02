<?php

namespace App\Http\Resources\Pendidikan;

use Illuminate\Http\Resources\Json\JsonResource;

class PendidikanResource extends JsonResource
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
            'tingkat' => $this->tingkat,
            'nama_sekolah' => $this->nama_sekolah,
            'jurusan' => $this->jurusan,
            'tahun_masuk' => $this->tahun_masuk,
            'tahun_lulus' => $this->tahun_lulus,
            'nilai' => $this->nilai,
            'file_ijazah' => $this->file_ijazah,
            'file_transkrip' => $this->file_transkrip,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}