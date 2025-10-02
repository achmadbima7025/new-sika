<?php

namespace App\Http\Resources\Gaji;

use Illuminate\Http\Resources\Json\JsonResource;

class GajiResource extends JsonResource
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
            'periode' => $this->periode,
            'gaji_pokok' => $this->gaji_pokok,
            'tunjangan_jabatan' => $this->tunjangan_jabatan,
            'tunjangan_transport' => $this->tunjangan_transport,
            'tunjangan_makan' => $this->tunjangan_makan,
            'tunjangan_lain' => $this->tunjangan_lain,
            'lembur' => $this->lembur,
            'pajak' => $this->pajak,
            'bpjs_kesehatan' => $this->bpjs_kesehatan,
            'bpjs_ketenagakerjaan' => $this->bpjs_ketenagakerjaan,
            'potongan_lain' => $this->potongan_lain,
            'total_gaji' => $this->total_gaji,
            'status_pembayaran' => $this->status_pembayaran,
            'tanggal_pembayaran' => $this->tanggal_pembayaran,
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