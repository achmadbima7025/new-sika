<?php

namespace App\Http\Requests\Kontrak;

use Illuminate\Foundation\Http\FormRequest;

class StoreKontrakRequest extends FormRequest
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
            'jenis_kontrak' => 'required|string|max:50',
            'nomor_kontrak' => 'required|string|unique:kontraks,nomor_kontrak',
            'tanggal_mulai' => 'required|date',
            'tanggal_selesai' => 'nullable|date|after_or_equal:tanggal_mulai',
            'status' => 'required|in:Aktif,Tidak Aktif,Selesai',
            'file_kontrak' => 'nullable|file|mimes:pdf,doc,docx|max:10240', // Max 10MB
            'keterangan' => 'nullable|string',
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
            'jenis_kontrak.required' => 'Jenis kontrak wajib diisi.',
            'jenis_kontrak.max' => 'Jenis kontrak maksimal 50 karakter.',
            'nomor_kontrak.required' => 'Nomor kontrak wajib diisi.',
            'nomor_kontrak.unique' => 'Nomor kontrak sudah digunakan.',
            'tanggal_mulai.required' => 'Tanggal mulai wajib diisi.',
            'tanggal_mulai.date' => 'Tanggal mulai harus berupa tanggal yang valid.',
            'tanggal_selesai.date' => 'Tanggal selesai harus berupa tanggal yang valid.',
            'tanggal_selesai.after_or_equal' => 'Tanggal selesai harus sama atau setelah tanggal mulai.',
            'status.required' => 'Status kontrak wajib dipilih.',
            'status.in' => 'Status kontrak tidak valid.',
            'file_kontrak.file' => 'File kontrak harus berupa file.',
            'file_kontrak.mimes' => 'File kontrak harus berupa PDF, DOC, atau DOCX.',
            'file_kontrak.max' => 'Ukuran file kontrak maksimal 10MB.',
        ];
    }
}