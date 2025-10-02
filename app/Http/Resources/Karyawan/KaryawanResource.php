<?php

namespace App\Http\Resources\Karyawan;

use Illuminate\Http\Resources\Json\JsonResource;

class KaryawanResource extends JsonResource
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
            'user_id' => $this->user_id,
            'nip' => $this->nip,
            'nik' => $this->nik,
            'nama' => $this->nama,
            'jenis_kelamin' => $this->jenis_kelamin,
            'tempat_lahir' => $this->tempat_lahir,
            'tgl_lahir' => $this->tgl_lahir ? $this->tgl_lahir->format('Y-m-d') : null,
            'agama' => $this->agama,
            'status_pernikahan' => $this->status_pernikahan,
            'alamat' => $this->alamat,
            'telp' => $this->telp,
            'email_pribadi' => $this->email_pribadi,
            'foto' => $this->foto,
            'status_karyawan' => $this->status_karyawan,
            'tanggal_masuk' => $this->tanggal_masuk ? $this->tanggal_masuk->format('Y-m-d') : null,
            'tanggal_keluar' => $this->tanggal_keluar ? $this->tanggal_keluar->format('Y-m-d') : null,
            'departemen_id' => $this->departemen_id,
            'departemen' => $this->whenLoaded('departemen', function () {
                return [
                    'id' => $this->departemen->id,
                    'nama' => $this->departemen->nama,
                    'kode' => $this->departemen->kode,
                ];
            }),
            'jabatan_id' => $this->jabatan_id,
            'jabatan' => $this->whenLoaded('jabatan', function () {
                return [
                    'id' => $this->jabatan->id,
                    'nama' => $this->jabatan->nama,
                    'kode' => $this->jabatan->kode,
                ];
            }),
            'atasan_langsung_id' => $this->atasan_langsung_id,
            'atasan_langsung' => $this->whenLoaded('atasanLangsung', function () {
                return $this->atasanLangsung ? [
                    'id' => $this->atasanLangsung->id,
                    'nip' => $this->atasanLangsung->nip,
                    'nama' => $this->atasanLangsung->nama,
                ] : null;
            }),
            'user' => $this->whenLoaded('user', function () {
                return $this->user ? [
                    'id' => $this->user->id,
                    'name' => $this->user->name,
                    'email' => $this->user->email,
                ] : null;
            }),
            'created_at' => $this->created_at ? $this->created_at->format('Y-m-d H:i:s') : null,
            'updated_at' => $this->updated_at ? $this->updated_at->format('Y-m-d H:i:s') : null,
        ];
    }
}