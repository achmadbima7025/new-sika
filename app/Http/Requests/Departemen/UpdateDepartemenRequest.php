<?php

namespace App\Http\Requests\Departemen;

use Illuminate\Foundation\Http\FormRequest;

class UpdateDepartemenRequest extends FormRequest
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
        $departemenId = $this->route('id');
        
        return [
            'nama' => 'required|string|max:255',
            'kode' => 'required|string|max:50|unique:departemens,kode,' . $departemenId,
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