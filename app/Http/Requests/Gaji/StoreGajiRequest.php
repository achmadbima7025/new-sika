<?php

namespace App\Http\Requests\Gaji;

use Illuminate\Foundation\Http\FormRequest;

class StoreGajiRequest extends FormRequest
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
            'periode' => 'required|string|date_format:Y-m|unique:gajis,karyawan_id,NULL,id,periode',
            'gaji_pokok' => 'required|numeric|min:0',
            'tunjangan_jabatan' => 'nullable|numeric|min:0',
            'tunjangan_transport' => 'nullable|numeric|min:0',
            'tunjangan_makan' => 'nullable|numeric|min:0',
            'tunjangan_lain' => 'nullable|numeric|min:0',
            'lembur' => 'nullable|numeric|min:0',
            'pajak' => 'nullable|numeric|min:0',
            'bpjs_kesehatan' => 'nullable|numeric|min:0',
            'bpjs_ketenagakerjaan' => 'nullable|numeric|min:0',
            'potongan_lain' => 'nullable|numeric|min:0',
            'total_gaji' => 'nullable|numeric',
            'status_pembayaran' => 'nullable|in:Pending,Dibayar,Gagal',
            'tanggal_pembayaran' => 'nullable|date',
            'keterangan' => 'nullable|string|max:500',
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
            'periode.required' => 'Periode gaji wajib diisi.',
            'periode.date_format' => 'Format periode gaji tidak valid. Gunakan format YYYY-MM.',
            'periode.unique' => 'Gaji untuk periode ini sudah ada untuk karyawan ini.',
            'gaji_pokok.required' => 'Gaji pokok wajib diisi.',
            'gaji_pokok.numeric' => 'Gaji pokok harus berupa angka.',
            'gaji_pokok.min' => 'Gaji pokok tidak boleh kurang dari 0.',
            'tunjangan_jabatan.numeric' => 'Tunjangan jabatan harus berupa angka.',
            'tunjangan_jabatan.min' => 'Tunjangan jabatan tidak boleh kurang dari 0.',
            'tunjangan_transport.numeric' => 'Tunjangan transport harus berupa angka.',
            'tunjangan_transport.min' => 'Tunjangan transport tidak boleh kurang dari 0.',
            'tunjangan_makan.numeric' => 'Tunjangan makan harus berupa angka.',
            'tunjangan_makan.min' => 'Tunjangan makan tidak boleh kurang dari 0.',
            'tunjangan_lain.numeric' => 'Tunjangan lain harus berupa angka.',
            'tunjangan_lain.min' => 'Tunjangan lain tidak boleh kurang dari 0.',
            'lembur.numeric' => 'Lembur harus berupa angka.',
            'lembur.min' => 'Lembur tidak boleh kurang dari 0.',
            'pajak.numeric' => 'Pajak harus berupa angka.',
            'pajak.min' => 'Pajak tidak boleh kurang dari 0.',
            'bpjs_kesehatan.numeric' => 'BPJS Kesehatan harus berupa angka.',
            'bpjs_kesehatan.min' => 'BPJS Kesehatan tidak boleh kurang dari 0.',
            'bpjs_ketenagakerjaan.numeric' => 'BPJS Ketenagakerjaan harus berupa angka.',
            'bpjs_ketenagakerjaan.min' => 'BPJS Ketenagakerjaan tidak boleh kurang dari 0.',
            'potongan_lain.numeric' => 'Potongan lain harus berupa angka.',
            'potongan_lain.min' => 'Potongan lain tidak boleh kurang dari 0.',
            'total_gaji.numeric' => 'Total gaji harus berupa angka.',
            'status_pembayaran.in' => 'Status pembayaran tidak valid.',
            'tanggal_pembayaran.date' => 'Tanggal pembayaran harus berupa tanggal yang valid.',
            'keterangan.string' => 'Keterangan harus berupa teks.',
            'keterangan.max' => 'Keterangan maksimal 500 karakter.',
        ];
    }
}