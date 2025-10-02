<?php

namespace App\Http\Requests\Cuti;

use Illuminate\Foundation\Http\FormRequest;

class StoreCutiRequest extends FormRequest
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
            'jenis_cuti' => 'required|in:Tahunan,Sakit,Hamil/Melahirkan,Besar,Kecil,Keagamaan,Lainnya',
            'tanggal_mulai' => 'required|date|before_or_equal:tanggal_selesai',
            'tanggal_selesai' => 'required|date|after_or_equal:tanggal_mulai',
            'lama_cuti' => 'required|integer|min:1',
            'keterangan' => 'nullable|string|max:500',
            'status' => 'required|in:Diajukan,Disetujui,Ditolak,Dibatalkan',
            'tanggal_pengajuan' => 'required|date',
            'disetujui_oleh' => 'nullable|exists:karyawans,id',
            'catatan_penolakan' => 'nullable|string|max:500',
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
            'jenis_cuti.required' => 'Jenis cuti wajib dipilih.',
            'jenis_cuti.in' => 'Jenis cuti tidak valid.',
            'tanggal_mulai.required' => 'Tanggal mulai cuti wajib diisi.',
            'tanggal_mulai.date' => 'Tanggal mulai cuti harus berupa tanggal yang valid.',
            'tanggal_mulai.before_or_equal' => 'Tanggal mulai cuti harus sama atau sebelum tanggal selesai.',
            'tanggal_selesai.required' => 'Tanggal selesai cuti wajib diisi.',
            'tanggal_selesai.date' => 'Tanggal selesai cuti harus berupa tanggal yang valid.',
            'tanggal_selesai.after_or_equal' => 'Tanggal selesai cuti harus sama atau setelah tanggal mulai.',
            'lama_cuti.required' => 'Lama cuti wajib diisi.',
            'lama_cuti.integer' => 'Lama cuti harus berupa angka.',
            'lama_cuti.min' => 'Lama cuti minimal 1 hari.',
            'keterangan.string' => 'Keterangan harus berupa teks.',
            'keterangan.max' => 'Keterangan maksimal 500 karakter.',
            'status.required' => 'Status cuti wajib dipilih.',
            'status.in' => 'Status cuti tidak valid.',
            'tanggal_pengajuan.required' => 'Tanggal pengajuan wajib diisi.',
            'tanggal_pengajuan.date' => 'Tanggal pengajuan harus berupa tanggal yang valid.',
            'disetujui_oleh.exists' => 'Karyawan yang menyetujui tidak valid.',
            'catatan_penolakan.string' => 'Catatan penolakan harus berupa teks.',
            'catatan_penolakan.max' => 'Catatan penolakan maksimal 500 karakter.',
        ];
    }
}