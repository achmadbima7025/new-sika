<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\Karyawan;
use App\Models\Departemen;
use App\Models\Jabatan;

class KaryawanNIPGenerationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Seed the database with existing data
        $this->artisan('db:seed', ['--class' => 'DepartemenSeeder']);
        $this->artisan('db:seed', ['--class' => 'JabatanSeeder']);
    }

    /** @test */
    public function it_generates_nip_automatically_when_not_provided()
    {
        $departemen = Departemen::first();
        $jabatan = Jabatan::first();
        
        $karyawanData = [
            'nama' => 'Budi Santoso',
            'nik' => '1234567890123456',
            'departemen_id' => $departemen->id,
            'jabatan_id' => $jabatan->id,
            'tanggal_masuk' => '2025-01-15',
            'status_karyawan' => 'Aktif'
        ];

        $karyawan = Karyawan::create($karyawanData);

        $this->assertNotNull($karyawan->nip);
        $this->assertStringStartsWith('KAR-' . date('Y'), $karyawan->nip);
    }

    /** @test */
    public function it_uses_provided_nip_when_available()
    {
        $departemen = Departemen::first();
        $jabatan = Jabatan::first();
        
        $customNIP = 'EMP-2025-0001';
        
        $karyawanData = [
            'nip' => $customNIP,
            'nama' => 'Budi Santoso',
            'nik' => '1234567890123456',
            'departemen_id' => $departemen->id,
            'jabatan_id' => $jabatan->id,
            'tanggal_masuk' => '2025-01-15',
            'status_karyawan' => 'Aktif'
        ];

        $karyawan = Karyawan::create($karyawanData);

        $this->assertEquals($customNIP, $karyawan->nip);
    }

    /** @test */
    public function it_generates_unique_nip_for_multiple_employees()
    {
        $departemen = Departemen::first();
        $jabatan = Jabatan::first();
        
        $karyawanData1 = [
            'nama' => 'Budi Santoso',
            'nik' => '1234567890123456',
            'departemen_id' => $departemen->id,
            'jabatan_id' => $jabatan->id,
            'tanggal_masuk' => '2025-01-15',
            'status_karyawan' => 'Aktif'
        ];

        $karyawanData2 = [
            'nama' => 'Ahmad Rahman',
            'nik' => '1234567890123457',
            'departemen_id' => $departemen->id,
            'jabatan_id' => $jabatan->id,
            'tanggal_masuk' => '2025-01-16',
            'status_karyawan' => 'Aktif'
        ];

        $karyawan1 = Karyawan::create($karyawanData1);
        $karyawan2 = Karyawan::create($karyawanData2);

        $this->assertNotEquals($karyawan1->nip, $karyawan2->nip);
        $this->assertStringStartsWith('KAR-' . date('Y'), $karyawan1->nip);
        $this->assertStringStartsWith('KAR-' . date('Y'), $karyawan2->nip);
    }
}