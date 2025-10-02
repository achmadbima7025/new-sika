<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Karyawan;
use App\Models\User;
use App\Models\Departemen;
use App\Models\Jabatan;
use Illuminate\Support\Facades\Hash;

class KaryawanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ambil ID departemen dan jabatan
        $ti = Departemen::where('kode', 'TI')->first();
        $hr = Departemen::where('kode', 'HR')->first();
        $keu = Departemen::where('kode', 'KEU')->first();

        $managerTi = Jabatan::where('kode', 'TI-MGR')->first();
        $programmer = Jabatan::where('kode', 'TI-PROG')->first();
        $managerHr = Jabatan::where('kode', 'HR-MGR')->first();
        $staffHr = Jabatan::where('kode', 'HR-STF')->first();
        $managerKeu = Jabatan::where('kode', 'KEU-MGR')->first();
        $staffKeu = Jabatan::where('kode', 'KEU-ACC')->first();

        // Ambil atau buat user terlebih dahulu agar tidak terjadi duplikat
        $userAdmin = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin Utama',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $userTiManager = User::firstOrCreate(
            ['email' => 'manager.ti@example.com'],
            [
                'name' => 'Manager TI',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $userHrManager = User::firstOrCreate(
            ['email' => 'manager.hr@example.com'],
            [
                'name' => 'Manager HR',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $userKeuManager = User::firstOrCreate(
            ['email' => 'manager.keu@example.com'],
            [
                'name' => 'Manager Keuangan',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $user1 = User::firstOrCreate(
            ['email' => 'karyawan1@example.com'],
            [
                'name' => 'Karyawan 1',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $user2 = User::firstOrCreate(
            ['email' => 'karyawan2@example.com'],
            [
                'name' => 'Karyawan 2',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // Data karyawan - membuat manajer terlebih dahulu (tanpa atasan)
        $manajerData = [
            [
                'user_id' => $userAdmin->id,
                'nip' => 'K001',
                'nik' => '1234567890123456',
                'nama' => 'Admin Utama',
                'jenis_kelamin' => 'L',
                'tempat_lahir' => 'Jakarta',
                'tgl_lahir' => '1985-05-15',
                'agama' => 'Islam',
                'status_pernikahan' => 'Kawin',
                'alamat' => 'Jl. Admin No. 1, Jakarta',
                'telp' => '081234567890',
                'email_pribadi' => 'admin.pribadi@example.com',
                'status_karyawan' => 'Aktif',
                'tanggal_masuk' => now()->subYears(5),
                'tanggal_keluar' => null,
                'departemen_id' => $hr->id,
                'jabatan_id' => $managerHr->id,
                'atasan_langsung_id' => null,
            ],
            [
                'user_id' => $userTiManager->id,
                'nip' => 'K002',
                'nik' => '2345678901234567',
                'nama' => 'Manager Teknologi Informasi',
                'jenis_kelamin' => 'L',
                'tempat_lahir' => 'Bandung',
                'tgl_lahir' => '1982-07-20',
                'agama' => 'Islam',
                'status_pernikahan' => 'Kawin',
                'alamat' => 'Jl. IT No. 2, Bandung',
                'telp' => '081234567891',
                'email_pribadi' => 'manager.ti.pribadi@example.com',
                'status_karyawan' => 'Aktif',
                'tanggal_masuk' => now()->subYears(4),
                'tanggal_keluar' => null,
                'departemen_id' => $ti->id,
                'jabatan_id' => $managerTi->id,
                'atasan_langsung_id' => null,
            ],
            [
                'user_id' => $userHrManager->id,
                'nip' => 'K003',
                'nik' => '3456789012345678',
                'nama' => 'Manager Human Resources',
                'jenis_kelamin' => 'P',
                'tempat_lahir' => 'Surabaya',
                'tgl_lahir' => '1980-11-10',
                'agama' => 'Kristen',
                'status_pernikahan' => 'Kawin',
                'alamat' => 'Jl. HR No. 3, Surabaya',
                'telp' => '081234567892',
                'email_pribadi' => 'manager.hr.pribadi@example.com',
                'status_karyawan' => 'Aktif',
                'tanggal_masuk' => now()->subYears(6),
                'tanggal_keluar' => null,
                'departemen_id' => $hr->id,
                'jabatan_id' => $managerHr->id,
                'atasan_langsung_id' => null,
            ],
            [
                'user_id' => $userKeuManager->id,
                'nip' => 'K004',
                'nik' => '4567890123456789',
                'nama' => 'Manager Keuangan',
                'jenis_kelamin' => 'L',
                'tempat_lahir' => 'Medan',
                'tgl_lahir' => '1978-03-25',
                'agama' => 'Islam',
                'status_pernikahan' => 'Kawin',
                'alamat' => 'Jl. Keuangan No. 4, Medan',
                'telp' => '081234567893',
                'email_pribadi' => 'manager.keu.pribadi@example.com',
                'status_karyawan' => 'Aktif',
                'tanggal_masuk' => now()->subYears(7),
                'tanggal_keluar' => null,
                'departemen_id' => $keu->id,
                'jabatan_id' => $managerKeu->id,
                'atasan_langsung_id' => null,
            ]
        ];

        $staffData = [
            [
                'user_id' => $user1->id,
                'nip' => 'K005',
                'nik' => '5678901234567890',
                'nama' => 'Programmer Senior',
                'jenis_kelamin' => 'L',
                'tempat_lahir' => 'Yogyakarta',
                'tgl_lahir' => '1990-12-05',
                'agama' => 'Islam',
                'status_pernikahan' => 'Belum Kawin',
                'alamat' => 'Jl. Developer No. 5, Yogyakarta',
                'telp' => '081234567894',
                'email_pribadi' => 'programmer1.pribadi@example.com',
                'status_karyawan' => 'Aktif',
                'tanggal_masuk' => now()->subYears(2),
                'tanggal_keluar' => null,
                'departemen_id' => $ti->id,
                'jabatan_id' => $programmer->id,
                'atasan_langsung_id' => null, // Akan diupdate setelah semua karyawan dibuat
            ],
            [
                'user_id' => $user2->id,
                'nip' => 'K006',
                'nik' => '6789012345678901',
                'nama' => 'Staff HR',
                'jenis_kelamin' => 'P',
                'tempat_lahir' => 'Semarang',
                'tgl_lahir' => '1992-08-18',
                'agama' => 'Kristen',
                'status_pernikahan' => 'Belum Kawin',
                'alamat' => 'Jl. Personnel No. 6, Semarang',
                'telp' => '081234567895',
                'email_pribadi' => 'staff.hr.pribadi@example.com',
                'status_karyawan' => 'Aktif',
                'tanggal_masuk' => now()->subYears(1),
                'tanggal_keluar' => null,
                'departemen_id' => $hr->id,
                'jabatan_id' => $staffHr->id,
                'atasan_langsung_id' => null, // Akan diupdate setelah semua karyawan dibuat
            ]
        ];

        // Buat manajer terlebih dahulu
        $createdManajers = [];
        foreach ($manajerData as $karyawanData) {
            $karyawan = Karyawan::create($karyawanData);
            $createdManajers[$karyawan->user_id] = $karyawan->id;
        }

        // Buat staff dan update atasan langsung
        foreach ($staffData as $karyawanData) {
            // Cari ID atasan berdasarkan relasi jabatan
            $atasanId = null;
            if ($karyawanData['departemen_id'] == $ti->id) {
                $atasanId = $createdManajers[$userTiManager->id] ?? null;
            } elseif ($karyawanData['departemen_id'] == $hr->id) {
                $atasanId = $createdManajers[$userHrManager->id] ?? null;
            }

            $karyawanData['atasan_langsung_id'] = $atasanId;
            Karyawan::create($karyawanData);
        }
    }
}
