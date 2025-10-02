<?php

namespace App\Http\Requests\Kehadiran;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateKehadiranRequest extends FormRequest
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
        $id = $this->route('kehadiran');
        
        return [
            'karyawan_id' => 'sometimes|exists:karyawans,id',
            'tanggal' => [
                'sometimes',
                'date',
                Rule::unique('kehadirans')->ignore($id)->where(function ($query) {
                    return $query->where('karyawan_id', request()->karyawan_id ?? $this->route('kehadiran'));
                }),
            ],
            'jam_masuk' => 'nullable|date_format:H:i',
            'jam_keluar' => 'nullable|date_format:H:i|after:jam_masuk',
            'status_kehadiran' => 'sometimes|in:Hadir,Izin,Sakit,Alpa,Cuti',
            'keterangan' => 'nullable|string|max:500',
        ];
    }

    /**
     * Get custom messages for validation errors.
     */
    public function messages(): array
    {
        return [
            'karyawan_id.exists' => 'Karyawan yang dipilih tidak valid.',
            'tanggal.date' => 'Tanggal kehadiran harus berupa tanggal yang valid.',
            'tanggal.unique' => 'Kehadiran untuk tanggal ini sudah ada untuk karyawan ini.',
            'jam_masuk.date_format' => 'Format jam masuk tidak valid. Gunakan format HH:MM.',
            'jam_keluar.date_format' => 'Format jam keluar tidak valid. Gunakan format HH:MM.',
            'jam_keluar.after' => 'Jam keluar harus setelah jam masuk.',
            'status_kehadiran.in' => 'Status kehadiran tidak valid.',
            'keterangan.string' => 'Keterangan harus berupa teks.',
            'keterangan.max' => 'Keterangan maksimal 500 karakter.',
        ];
    }
}