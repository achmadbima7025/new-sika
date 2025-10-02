<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Departemen;

class DepartemenSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departemens = [
            [
                'nama' => 'Teknologi Informasi',
                'kode' => 'TI',
                'deskripsi' => 'Departemen Teknologi Informasi bertugas mengelola sistem informasi dan teknologi perusahaan'
            ],
            [
                'nama' => 'Keuangan',
                'kode' => 'KEU',
                'deskripsi' => 'Departemen Keuangan bertugas mengelola keuangan perusahaan'
            ],
            [
                'nama' => 'Human Resources',
                'kode' => 'HR',
                'deskripsi' => 'Departemen Sumber Daya Manusia bertugas mengelola karyawan dan kebijakan SDM'
            ],
            [
                'nama' => 'Pemasaran',
                'kode' => 'MKT',
                'deskripsi' => 'Departemen Pemasaran bertugas mengelola strategi pemasaran dan promosi'
            ],
            [
                'nama' => 'Operasional',
                'kode' => 'OPS',
                'deskripsi' => 'Departemen Operasional bertugas mengelola kegiatan operasional sehari-hari'
            ],
            [
                'nama' => 'Administrasi',
                'kode' => 'ADM',
                'deskripsi' => 'Departemen Administrasi bertugas mengelola administrasi perusahaan'
            ]
        ];

        foreach ($departemens as $departemen) {
            Departemen::create($departemen);
        }
    }
}
