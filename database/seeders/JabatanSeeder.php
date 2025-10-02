<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Jabatan;
use App\Models\Departemen;

class JabatanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ambil ID departemen
        $ti = Departemen::where('kode', 'TI')->first();
        $keu = Departemen::where('kode', 'KEU')->first();
        $hr = Departemen::where('kode', 'HR')->first();
        $mkt = Departemen::where('kode', 'MKT')->first();
        $ops = Departemen::where('kode', 'OPS')->first();
        $adm = Departemen::where('kode', 'ADM')->first();

        $jabatans = [
            // Departemen TI
            [
                'nama' => 'Manager Teknologi Informasi',
                'kode' => 'TI-MGR',
                'deskripsi' => 'Manager Departemen Teknologi Informasi',
                'gaji_pokok' => 15000000,
                'departemen_id' => $ti->id
            ],
            [
                'nama' => 'Supervisor Teknologi Informasi',
                'kode' => 'TI-SPV',
                'deskripsi' => 'Supervisor Departemen Teknologi Informasi',
                'gaji_pokok' => 10000000,
                'departemen_id' => $ti->id
            ],
            [
                'nama' => 'Software Engineer',
                'kode' => 'TI-ENG',
                'deskripsi' => 'Software Engineer',
                'gaji_pokok' => 8000000,
                'departemen_id' => $ti->id
            ],
            [
                'nama' => 'Programmer',
                'kode' => 'TI-PROG',
                'deskripsi' => 'Programmer',
                'gaji_pokok' => 7000000,
                'departemen_id' => $ti->id
            ],
            
            // Departemen Keuangan
            [
                'nama' => 'Manager Keuangan',
                'kode' => 'KEU-MGR',
                'deskripsi' => 'Manager Departemen Keuangan',
                'gaji_pokok' => 15000000,
                'departemen_id' => $keu->id
            ],
            [
                'nama' => 'Supervisor Keuangan',
                'kode' => 'KEU-SPV',
                'deskripsi' => 'Supervisor Departemen Keuangan',
                'gaji_pokok' => 10000000,
                'departemen_id' => $keu->id
            ],
            [
                'nama' => 'Staff Akuntansi',
                'kode' => 'KEU-ACC',
                'deskripsi' => 'Staff Akuntansi',
                'gaji_pokok' => 6000000,
                'departemen_id' => $keu->id
            ],
            
            // Departemen HR
            [
                'nama' => 'Manager Human Resources',
                'kode' => 'HR-MGR',
                'deskripsi' => 'Manager Departemen Human Resources',
                'gaji_pokok' => 15000000,
                'departemen_id' => $hr->id
            ],
            [
                'nama' => 'Supervisor Human Resources',
                'kode' => 'HR-SPV',
                'deskripsi' => 'Supervisor Departemen Human Resources',
                'gaji_pokok' => 10000000,
                'departemen_id' => $hr->id
            ],
            [
                'nama' => 'Staff Human Resources',
                'kode' => 'HR-STF',
                'deskripsi' => 'Staff Human Resources',
                'gaji_pokok' => 6500000,
                'departemen_id' => $hr->id
            ],
            
            // Departemen Pemasaran
            [
                'nama' => 'Manager Pemasaran',
                'kode' => 'MKT-MGR',
                'deskripsi' => 'Manager Departemen Pemasaran',
                'gaji_pokok' => 15000000,
                'departemen_id' => $mkt->id
            ],
            [
                'nama' => 'Supervisor Pemasaran',
                'kode' => 'MKT-SPV',
                'deskripsi' => 'Supervisor Departemen Pemasaran',
                'gaji_pokok' => 10000000,
                'departemen_id' => $mkt->id
            ],
            [
                'nama' => 'Staff Pemasaran',
                'kode' => 'MKT-STF',
                'deskripsi' => 'Staff Pemasaran',
                'gaji_pokok' => 6000000,
                'departemen_id' => $mkt->id
            ],
            
            // Departemen Operasional
            [
                'nama' => 'Manager Operasional',
                'kode' => 'OPS-MGR',
                'deskripsi' => 'Manager Departemen Operasional',
                'gaji_pokok' => 15000000,
                'departemen_id' => $ops->id
            ],
            [
                'nama' => 'Staff Operasional',
                'kode' => 'OPS-STF',
                'deskripsi' => 'Staff Operasional',
                'gaji_pokok' => 5500000,
                'departemen_id' => $ops->id
            ],
            
            // Departemen Administrasi
            [
                'nama' => 'Manager Administrasi',
                'kode' => 'ADM-MGR',
                'deskripsi' => 'Manager Departemen Administrasi',
                'gaji_pokok' => 15000000,
                'departemen_id' => $adm->id
            ],
            [
                'nama' => 'Staff Administrasi',
                'kode' => 'ADM-STF',
                'deskripsi' => 'Staff Administrasi',
                'gaji_pokok' => 5000000,
                'departemen_id' => $adm->id
            ]
        ];

        foreach ($jabatans as $jabatan) {
            Jabatan::create($jabatan);
        }
    }
}
