<?php

namespace App\Http\Resources\Cuti;

use Illuminate\Http\Resources\Json\JsonResource;

class CutiResource extends JsonResource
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
            'jenis_cuti' => $this->jenis_cuti,
            'tanggal_mulai' => $this->tanggal_mulai,
            'tanggal_selesai' => $this->tanggal_selesai,
            'lama_cuti' => $this->lama_cuti,
            'keterangan' => $this->keterangan,
            'status' => $this->status,
            'tanggal_pengajuan' => $this->tanggal_pengajuan,
            'disetujui_oleh' => $this->disetujui_oleh,
            'catatan_penolakan' => $this->catatan_penolakan,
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
            'perequest' => $this->whenLoaded('perequest', function () {
                return [
                    'id' => $this->perequest->id,
                    'nip' => $this->perequest->nip,
                    'nama' => $this->perequest->nama,
                ];
            }),
        ];
    }
}