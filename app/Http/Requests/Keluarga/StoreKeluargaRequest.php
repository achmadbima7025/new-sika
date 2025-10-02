<?php

namespace App\Http\Requests\Keluarga;

use Illuminate\Foundation\Http\FormRequest;

class StoreKeluargaRequest extends FormRequest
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
        return [
            'karyawan_id' => 'required|exists:karyawans,id',
            'nama' => 'required|string|max:255',
            'hubungan' => 'required|in:Suami,Istri,Anak,Saudara,Ayah,Ibu',
            'tgl_lahir' => 'required|date',
            'pekerjaan' => 'nullable|string|max:255',
            'status_tanggungan' => 'required|boolean',
            'file_ktp' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240', // Max 10MB
        ];
    }

    /**
     * Get custom messages for validation errors.
     */
    public function messages(): array
    {
        return [
            'karyawan_id.required' => 'Karyawan wajib dipilih.',
            'karyawan_id.exists' => 'Karyawan yang dipilih tidak valid.',
            'nama.required' => 'Nama keluarga wajib diisi.',
            'nama.max' => 'Nama keluarga maksimal 255 karakter.',
            'hubungan.required' => 'Hubungan keluarga wajib dipilih.',
            'hubungan.in' => 'Hubungan keluarga tidak valid.',
            'tgl_lahir.required' => 'Tanggal lahir wajib diisi.',
            'tgl_lahir.date' => 'Tanggal lahir harus berupa tanggal yang valid.',
            'pekerjaan.max' => 'Pekerjaan maksimal 255 karakter.',
            'status_tanggungan.required' => 'Status tanggungan wajib dipilih.',
            'status_tanggungan.boolean' => 'Status tanggungan harus berupa benar atau salah.',
            'file_ktp.file' => 'File KTP harus berupa file.',
            'file_ktp.mimes' => 'File KTP harus berupa PDF, JPG, JPEG, atau PNG.',
            'file_ktp.max' => 'Ukuran file KTP maksimal 10MB.',
        ];
    }
}