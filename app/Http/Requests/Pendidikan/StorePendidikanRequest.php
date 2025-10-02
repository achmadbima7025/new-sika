<?php

namespace App\Http\Requests\Pendidikan;

use Illuminate\Foundation\Http\FormRequest;

class StorePendidikanRequest extends FormRequest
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
            'tingkat' => 'required|in:SD,SMP,SMA,D3,S1,S2,S3',
            'nama_sekolah' => 'required|string|max:255',
            'jurusan' => 'nullable|string|max:255',
            'tahun_masuk' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'tahun_lulus' => 'nullable|integer|min:1900|max:' . (date('Y') + 1) . '|gte:tahun_masuk',
            'nilai' => 'nullable|numeric|min:0|max:4.00',
            'file_ijazah' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240', // Max 10MB
            'file_transkrip' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240', // Max 10MB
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
            'tingkat.required' => 'Tingkat pendidikan wajib dipilih.',
            'tingkat.in' => 'Tingkat pendidikan tidak valid.',
            'nama_sekolah.required' => 'Nama sekolah wajib diisi.',
            'nama_sekolah.max' => 'Nama sekolah maksimal 255 karakter.',
            'tahun_masuk.required' => 'Tahun masuk wajib diisi.',
            'tahun_masuk.integer' => 'Tahun masuk harus berupa angka.',
            'tahun_masuk.min' => 'Tahun masuk tidak valid.',
            'tahun_masuk.max' => 'Tahun masuk tidak valid.',
            'tahun_lulus.integer' => 'Tahun lulus harus berupa angka.',
            'tahun_lulus.min' => 'Tahun lulus tidak valid.',
            'tahun_lulus.max' => 'Tahun lulus tidak valid.',
            'tahun_lulus.gte' => 'Tahun lulus harus sama atau setelah tahun masuk.',
            'nilai.numeric' => 'Nilai harus berupa angka.',
            'nilai.min' => 'Nilai minimal 0.',
            'nilai.max' => 'Nilai maksimal 4.00.',
            'file_ijazah.file' => 'File ijazah harus berupa file.',
            'file_ijazah.mimes' => 'File ijazah harus berupa PDF, JPG, JPEG, atau PNG.',
            'file_ijazah.max' => 'Ukuran file ijazah maksimal 10MB.',
            'file_transkrip.file' => 'File transkrip harus berupa file.',
            'file_transkrip.mimes' => 'File transkrip harus berupa PDF, JPG, JPEG, atau PNG.',
            'file_transkrip.max' => 'Ukuran file transkrip maksimal 10MB.',
        ];
    }
}