<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Karyawan;
use App\Models\Keluarga;
use App\Models\Pendidikan;
use App\Models\Kontrak;

class LainnyaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ambil data karyawan untuk membuat data pendukung
        $admin = Karyawan::where('nip', 'K001')->first();
        $programmer = Karyawan::where('nip', 'K005')->first();
        $staffHr = Karyawan::where('nip', 'K006')->first();

        // Data keluarga
        if ($admin) {
            Keluarga::create([
                'karyawan_id' => $admin->id,
                'nama' => 'Istri Admin',
                'hubungan' => 'Istri',
                'tgl_lahir' => '1987-06-12',
                'pekerjaan' => 'Guru',
                'status_tanggungan' => true,
            ]);

            Keluarga::create([
                'karyawan_id' => $admin->id,
                'nama' => 'Anak Admin 1',
                'hubungan' => 'Anak',
                'tgl_lahir' => '2010-03-15',
                'pekerjaan' => null,
                'status_tanggungan' => true,
            ]);

            Keluarga::create([
                'karyawan_id' => $admin->id,
                'nama' => 'Anak Admin 2',
                'hubungan' => 'Anak',
                'tgl_lahir' => '2013-09-22',
                'pekerjaan' => null,
                'status_tanggungan' => true,
            ]);
        }

        if ($programmer) {
            Keluarga::create([
                'karyawan_id' => $programmer->id,
                'nama' => 'Orang Tua Programmer',
                'hubungan' => 'Ayah',
                'tgl_lahir' => '1965-11-05',
                'pekerjaan' => 'Pensiunan',
                'status_tanggungan' => false,
            ]);
        }

        if ($staffHr) {
            Keluarga::create([
                'karyawan_id' => $staffHr->id,
                'nama' => 'Istri Staff HR',
                'hubungan' => 'Istri',
                'tgl_lahir' => '1993-01-30',
                'pekerjaan' => 'Freelancer',
                'status_tanggungan' => true,
            ]);
        }

        // Data pendidikan
        if ($admin) {
            Pendidikan::create([
                'karyawan_id' => $admin->id,
                'tingkat' => 'S2',
                'nama_sekolah' => 'Universitas Gadjah Mada',
                'jurusan' => 'Manajemen Sumber Daya Manusia',
                'tahun_masuk' => 2002,
                'tahun_lulus' => 2006,
                'nilai' => 3.75,
            ]);

            Pendidikan::create([
                'karyawan_id' => $admin->id,
                'tingkat' => 'S1',
                'nama_sekolah' => 'Universitas Indonesia',
                'jurusan' => 'Psikologi',
                'tahun_masuk' => 1998,
                'tahun_lulus' => 2002,
                'nilai' => 3.68,
            ]);
        }

        if ($programmer) {
            Pendidikan::create([
                'karyawan_id' => $programmer->id,
                'tingkat' => 'S1',
                'nama_sekolah' => 'Institut Teknologi Bandung',
                'jurusan' => 'Teknik Informatika',
                'tahun_masuk' => 2008,
                'tahun_lulus' => 2012,
                'nilai' => 3.82,
            ]);
        }

        if ($staffHr) {
            Pendidikan::create([
                'karyawan_id' => $staffHr->id,
                'tingkat' => 'S1',
                'nama_sekolah' => 'Universitas Gadjah Mada',
                'jurusan' => 'Ilmu Komunikasi',
                'tahun_masuk' => 2010,
                'tahun_lulus' => 2014,
                'nilai' => 3.70,
            ]);
        }

        // Data kontrak
        if ($admin) {
            Kontrak::create([
                'karyawan_id' => $admin->id,
                'jenis_kontrak' => 'PKWTT',
                'nomor_kontrak' => 'KONTRAK-001',
                'tanggal_mulai' => now()->subYears(5),
                'tanggal_selesai' => null,
                'status' => 'Aktif',
                'keterangan' => 'Kontrak tetap untuk karyawan manajerial'
            ]);
        }

        if ($programmer) {
            Kontrak::create([
                'karyawan_id' => $programmer->id,
                'jenis_kontrak' => 'PKWT',
                'nomor_kontrak' => 'KONTRAK-002',
                'tanggal_mulai' => now()->subYears(2),
                'tanggal_selesai' => now()->addYears(1),
                'status' => 'Aktif',
                'keterangan' => 'Kontrak kerja untuk posisi programmer'
            ]);
        }

        if ($staffHr) {
            Kontrak::create([
                'karyawan_id' => $staffHr->id,
                'jenis_kontrak' => 'PKWT',
                'nomor_kontrak' => 'KONTRAK-003',
                'tanggal_mulai' => now()->subYears(1),
                'tanggal_selesai' => now()->addYears(1),
                'status' => 'Aktif',
                'keterangan' => 'Kontrak kerja untuk posisi staff HR'
            ]);
        }
    }
}
