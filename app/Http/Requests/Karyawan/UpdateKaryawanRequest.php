<?php

namespace App\Http\Requests\Karyawan;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateKaryawanRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $karyawanId = $this->route('id');
        
        return [
            'user_id' => 'nullable|exists:users,id',
            'nip' => [
                'nullable',
                'string',
                Rule::unique('karyawans', 'nip')->ignore($karyawanId)
            ],
            'nik' => [
                'required',
                'string',
                Rule::unique('karyawans', 'nik')->ignore($karyawanId)
            ],
            'nama' => 'required|string|max:255',
            'jenis_kelamin' => 'nullable|in:L,P',
            'tempat_lahir' => 'nullable|string|max:255',
            'tgl_lahir' => 'nullable|date',
            'agama' => 'nullable|string|max:20',
            'status_pernikahan' => 'nullable|in:Belum Kawin,Kawin,Cerai Hidup,Cerai Mati',
            'alamat' => 'nullable|string',
            'telp' => 'nullable|string|max:20',
            'email_pribadi' => 'nullable|email|max:255',
            'foto' => 'nullable|string',
            'status_karyawan' => 'required|in:Aktif,Tidak Aktif,Kontrak,Magang,Probation',
            'tanggal_masuk' => 'required|date',
            'tanggal_keluar' => 'nullable|date',
            'departemen_id' => 'required|exists:departemens,id',
            'jabatan_id' => 'required|exists:jabatans,id',
            'atasan_langsung_id' => 'nullable|exists:karyawans,id',
        ];
    }

    /**
     * Get custom messages for validation errors.
     *
     * @return array
     */
    public function messages(): array
    {
        return [
            'nip.unique' => 'NIP sudah digunakan.',
            'nik.required' => 'NIK harus diisi.',
            'nik.unique' => 'NIK sudah digunakan.',
            'nama.required' => 'Nama harus diisi.',
            'departemen_id.required' => 'Departemen harus dipilih.',
            'jabatan_id.required' => 'Jabatan harus dipilih.',
            'status_karyawan.required' => 'Status karyawan harus dipilih.',
            'tanggal_masuk.required' => 'Tanggal masuk harus diisi.',
        ];
    }
}