<?php

namespace Tests\Unit\Departemen;

use Tests\TestCase;
use App\Models\Departemen;
use App\Models\Karyawan;
use App\Services\Departemen\DepartemenService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Pagination\LengthAwarePaginator;

class DepartemenServiceTest extends TestCase
{
    use RefreshDatabase;

    protected DepartemenService $departemenService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->departemenService = new DepartemenService();
    }

    /** @test */
    public function it_can_create_departemen()
    {
        $data = [
            'nama' => 'Teknologi Informasi',
            'kode' => 'TI',
            'deskripsi' => 'Departemen Teknologi Informasi',
        ];

        $departemen = $this->departemenService->createDepartemen($data);

        $this->assertDatabaseHas('departemens', [
            'nama' => 'Teknologi Informasi',
            'kode' => 'TI',
            'deskripsi' => 'Departemen Teknologi Informasi',
        ]);

        $this->assertEquals('Teknologi Informasi', $departemen->nama);
        $this->assertEquals('TI', $departemen->kode);
    }

    /** @test */
    public function it_can_retrieve_all_departemens_with_pagination()
    {
        Departemen::factory()->count(15)->create();

        $result = $this->departemenService->getAllDepartemens(10);

        $this->assertInstanceOf(LengthAwarePaginator::class, $result);
        $this->assertCount(10, $result->items());
        $this->assertEquals(15, $result->total());
    }

    /** @test */
    public function it_can_filter_departemens_by_search()
    {
        Departemen::create([
            'nama' => 'Departemen Teknologi Informasi',
            'kode' => 'TI',
            'deskripsi' => 'Departemen Teknologi Informasi',
        ]);

        Departemen::create([
            'nama' => 'Departemen Keuangan',
            'kode' => 'KEU',
            'deskripsi' => 'Departemen Keuangan',
        ]);

        $result = $this->departemenService->getAllDepartemens(10, 'Teknologi');

        $this->assertInstanceOf(LengthAwarePaginator::class, $result);
        $this->assertCount(1, $result->items());
        $this->assertEquals('Departemen Teknologi Informasi', $result->first()->nama);
    }

    /** @test */
    public function it_can_get_departemen_by_id()
    {
        $departemen = Departemen::factory()->create();

        $result = $this->departemenService->getDepartemenById($departemen->id);

        $this->assertInstanceOf(Departemen::class, $result);
        $this->assertEquals($departemen->id, $result->id);
    }

    /** @test */
    public function it_returns_null_when_departemen_not_found()
    {
        $result = $this->departemenService->getDepartemenById(999);

        $this->assertNull($result);
    }

    /** @test */
    public function it_can_update_departemen()
    {
        $departemen = Departemen::factory()->create([
            'nama' => 'Original Name',
            'kode' => 'ORIGINAL',
            'deskripsi' => 'Original Description',
        ]);

        $data = [
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
            'deskripsi' => 'Updated Description',
        ];

        $updatedDepartemen = $this->departemenService->updateDepartemen($departemen->id, $data);

        $this->assertInstanceOf(Departemen::class, $updatedDepartemen);
        $this->assertEquals('Updated Name', $updatedDepartemen->nama);
        $this->assertEquals('UPDATED', $updatedDepartemen->kode);
        $this->assertEquals('Updated Description', $updatedDepartemen->deskripsi);

        $this->assertDatabaseHas('departemens', [
            'id' => $departemen->id,
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
            'deskripsi' => 'Updated Description',
        ]);
    }

    /** @test */
    public function it_returns_null_when_updating_nonexistent_departemen()
    {
        $data = [
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
        ];

        $result = $this->departemenService->updateDepartemen(999, $data);

        $this->assertNull($result);
    }

    /** @test */
    public function it_can_delete_departemen()
    {
        $departemen = Departemen::factory()->create();

        $result = $this->departemenService->deleteDepartemen($departemen->id);

        $this->assertTrue($result);
        $this->assertDatabaseMissing('departemens', ['id' => $departemen->id]);
    }

    /** @test */
    public function it_returns_false_when_deleting_nonexistent_departemen()
    {
        $result = $this->departemenService->deleteDepartemen(999);

        $this->assertFalse($result);
    }

    /** @test */
    public function it_can_create_departemen_with_kepala_departemen()
    {
        // Create required related records first
        $referencedDepartemen = Departemen::factory()->create();
        $jabatan = \App\Models\Jabatan::factory()->create([
            'departemen_id' => $referencedDepartemen->id,
        ]);
        
        $karyawan = Karyawan::factory()->create([
            'departemen_id' => $referencedDepartemen->id,
            'jabatan_id' => $jabatan->id,
        ]);

        $data = [
            'nama' => 'Departemen SDM',
            'kode' => 'SDM',
            'deskripsi' => 'Departemen Sumber Daya Manusia',
            'kepala_departemen_id' => $karyawan->id,
        ];

        $departemen = $this->departemenService->createDepartemen($data);

        $this->assertDatabaseHas('departemens', [
            'nama' => 'Departemen SDM',
            'kode' => 'SDM',
            'deskripsi' => 'Departemen Sumber Daya Manusia',
            'kepala_departemen_id' => $karyawan->id,
        ]);

        $this->assertEquals($karyawan->id, $departemen->kepala_departemen_id);
    }
}