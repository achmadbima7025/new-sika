<?php

namespace App\Http\Requests\Departemen;

use Illuminate\Foundation\Http\FormRequest;

class StoreDepartemenRequest extends FormRequest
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
            'nama' => 'required|string|max:255',
            'kode' => 'required|string|unique:departemens,kode|max:50',
            'deskripsi' => 'nullable|string|max:1000',
            'kepala_departemen_id' => 'nullable|integer|exists:karyawans,id',
        ];
    }

    /**
     * Get custom messages for validation errors.
     */
    public function messages(): array
    {
        return [
            'nama.required' => 'Nama departemen wajib diisi.',
            'nama.max' => 'Nama departemen tidak boleh lebih dari :max karakter.',
            'kode.required' => 'Kode departemen wajib diisi.',
            'kode.unique' => 'Kode departemen sudah digunakan.',
            'kode.max' => 'Kode departemen tidak boleh lebih dari :max karakter.',
        ];
    }
}