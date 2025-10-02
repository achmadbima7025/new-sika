<?php

namespace App\Http\Requests\Cuti;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCutiRequest extends FormRequest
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
        $id = $this->route('cuti');
        
        return [
            'karyawan_id' => 'sometimes|exists:karyawans,id',
            'jenis_cuti' => 'sometimes|in:Tahunan,Sakit,Hamil/Melahirkan,Besar,Kecil,Keagamaan,Lainnya',
            'tanggal_mulai' => 'sometimes|date|before_or_equal:tanggal_selesai',
            'tanggal_selesai' => 'sometimes|date|after_or_equal:tanggal_mulai',
            'lama_cuti' => 'sometimes|integer|min:1',
            'keterangan' => 'nullable|string|max:500',
            'status' => 'sometimes|in:Diajukan,Disetujui,Ditolak,Dibatalkan',
            'tanggal_pengajuan' => 'sometimes|date',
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
            'karyawan_id.exists' => 'Karyawan yang dipilih tidak valid.',
            'jenis_cuti.in' => 'Jenis cuti tidak valid.',
            'tanggal_mulai.date' => 'Tanggal mulai cuti harus berupa tanggal yang valid.',
            'tanggal_mulai.before_or_equal' => 'Tanggal mulai cuti harus sama atau sebelum tanggal selesai.',
            'tanggal_selesai.date' => 'Tanggal selesai cuti harus berupa tanggal yang valid.',
            'tanggal_selesai.after_or_equal' => 'Tanggal selesai cuti harus sama atau setelah tanggal mulai.',
            'lama_cuti.integer' => 'Lama cuti harus berupa angka.',
            'lama_cuti.min' => 'Lama cuti minimal 1 hari.',
            'keterangan.string' => 'Keterangan harus berupa teks.',
            'keterangan.max' => 'Keterangan maksimal 500 karakter.',
            'status.in' => 'Status cuti tidak valid.',
            'tanggal_pengajuan.date' => 'Tanggal pengajuan harus berupa tanggal yang valid.',
            'disetujui_oleh.exists' => 'Karyawan yang menyetujui tidak valid.',
            'catatan_penolakan.string' => 'Catatan penolakan harus berupa teks.',
            'catatan_penolakan.max' => 'Catatan penolakan maksimal 500 karakter.',
        ];
    }
}