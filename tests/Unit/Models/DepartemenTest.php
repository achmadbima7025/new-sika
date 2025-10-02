<?php

namespace Tests\Unit\Models;

use Tests\TestCase;
use App\Models\Departemen;
use App\Models\Karyawan;
use Illuminate\Foundation\Testing\RefreshDatabase;

class DepartemenTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function it_has_correct_table_name()
    {
        $departemen = new Departemen();

        $this->assertEquals('departemens', $departemen->getTable());
    }

    /** @test */
    public function it_has_fillable_attributes()
    {
        $departemen = new Departemen();

        $fillable = [
            'nama',
            'kode',
            'deskripsi',
            'kepala_departemen_id',
        ];

        $this->assertEquals($fillable, $departemen->getFillable());
    }

    /** @test */
    public function it_has_casts()
    {
        $departemen = new Departemen();

        $casts = [
            'kepala_departemen_id' => 'integer',
        ];

        $expectedCasts = $departemen->getCasts();
        
        foreach ($casts as $key => $value) {
            $this->assertArrayHasKey($key, $expectedCasts);
            $this->assertEquals($value, $expectedCasts[$key]);
        }
    }

    /** @test */
    public function it_has_correct_relationship_with_kepala_departemen()
    {
        // Create required related records first
        $departemenRef = Departemen::factory()->create();
        $jabatan = \App\Models\Jabatan::factory()->create([
            'departemen_id' => $departemenRef->id,
        ]);
        
        $karyawan = Karyawan::factory()->create([
            'departemen_id' => $departemenRef->id,
            'jabatan_id' => $jabatan->id,
        ]);
        
        $departemen = Departemen::factory()->create([
            'kepala_departemen_id' => null,
        ]);

        $departemen->kepala_departemen_id = $karyawan->id;
        $departemen->save();

        $this->assertInstanceOf(Karyawan::class, $departemen->kepalaDepartemen);
        $this->assertEquals($karyawan->id, $departemen->kepalaDepartemen->id);
    }

    /** @test */
    public function it_has_correct_relationship_with_jabatans()
    {
        $departemen = Departemen::factory()->create();

        $this->assertEquals(0, $departemen->jabatans->count());
    }

    /** @test */
    public function it_has_correct_relationship_with_karyawans()
    {
        $departemen = Departemen::factory()->create();

        $this->assertEquals(0, $departemen->karyawans->count());
    }

    /** @test */
    public function it_can_create_departemen()
    {
        $data = [
            'nama' => 'Departemen Testing',
            'kode' => 'TEST',
            'deskripsi' => 'Testing Departemen Model',
        ];

        $departemen = Departemen::create($data);

        $this->assertDatabaseHas('departemens', $data);
        $this->assertInstanceOf(Departemen::class, $departemen);
        $this->assertEquals('Departemen Testing', $departemen->nama);
    }

    /** @test */
    public function it_can_update_departemen()
    {
        $departemen = Departemen::factory()->create([
            'nama' => 'Original Name',
            'kode' => 'ORIGINAL',
        ]);

        $departemen->update([
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
        ]);

        $this->assertDatabaseHas('departemens', [
            'id' => $departemen->id,
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
        ]);
    }

    /** @test */
    public function it_can_delete_departemen()
    {
        $departemen = Departemen::factory()->create();

        $departemen->delete();

        $this->assertDatabaseMissing('departemens', [
            'id' => $departemen->id,
        ]);
    }

    /** @test */
    public function it_has_unique_kode_constraint()
    {
        Departemen::create([
            'nama' => 'Departemen Testing',
            'kode' => 'TEST',
            'deskripsi' => 'Testing Departemen Model',
        ]);

        $this->expectException(\Illuminate\Database\QueryException::class);

        Departemen::create([
            'nama' => 'Another Departemen',
            'kode' => 'TEST', // This should fail as kode is unique
            'deskripsi' => 'Another Testing Departemen',
        ]);
    }
}