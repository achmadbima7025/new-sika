<?php

namespace Tests\Unit\Requests\Departemen;

use Tests\TestCase;
use App\Http\Requests\Departemen\StoreDepartemenRequest;
use App\Http\Requests\Departemen\UpdateDepartemenRequest;
use App\Models\Departemen;
use App\Models\Karyawan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DepartemenRequestValidationTest extends TestCase
{
    /** @test */
    public function store_departemen_request_validation_passes_with_valid_data()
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
        
        $data = [
            'nama' => 'Departemen Testing',
            'kode' => 'TEST',
            'deskripsi' => 'Testing validation rules',
            'kepala_departemen_id' => $karyawan->id,
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertFalse($validator->fails());
    }

    /** @test */
    public function store_departemen_request_validation_fails_without_nama()
    {
        $data = [
            'kode' => 'TEST',
            'deskripsi' => 'Testing validation rules',
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('nama', $validator->errors()->messages());
    }

    /** @test */
    public function store_departemen_request_validation_fails_without_kode()
    {
        $data = [
            'nama' => 'Departemen Testing',
            'deskripsi' => 'Testing validation rules',
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('kode', $validator->errors()->messages());
    }

    /** @test */
    public function store_departemen_request_validation_fails_with_duplicate_kode()
    {
        $existingDepartemen = Departemen::factory()->create([
            'nama' => 'Existing Departemen',
            'kode' => 'EXIST',
        ]);

        $data = [
            'nama' => 'New Departemen',
            'kode' => 'EXIST', // This already exists
            'deskripsi' => 'Testing validation rules',
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('kode', $validator->errors()->messages());
    }

    /** @test */
    public function store_departemen_request_validation_fails_with_invalid_kepala_departemen_id()
    {
        $data = [
            'nama' => 'Departemen Testing',
            'kode' => 'TEST',
            'deskripsi' => 'Testing validation rules',
            'kepala_departemen_id' => 99999, // Non-existent ID
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('kepala_departemen_id', $validator->errors()->messages());
    }

    /** @test */
    public function store_departemen_request_validation_passes_with_nullable_fields()
    {
        $data = [
            'nama' => 'Departemen Testing',
            'kode' => 'TEST',
            // deskripsi is nullable, kepala_departemen_id is nullable
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertFalse($validator->fails());
    }

    /** @test */
    public function store_departemen_request_validation_fails_with_too_long_nama()
    {
        $data = [
            'nama' => str_repeat('A', 256), // Exceeds max length of 255
            'kode' => 'TEST',
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('nama', $validator->errors()->messages());
    }

    /** @test */
    public function store_departemen_request_validation_fails_with_too_long_kode()
    {
        $data = [
            'nama' => 'Valid Name',
            'kode' => str_repeat('A', 51), // Exceeds max length of 50
        ];

        $request = new StoreDepartemenRequest();
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('kode', $validator->errors()->messages());
    }

    /** @test */
    public function update_departemen_request_validation_passes_with_valid_data()
    {
        $departemen = Departemen::factory()->create();
        
        // Create required related records first
        $departemenRef = Departemen::factory()->create();
        $jabatan = \App\Models\Jabatan::factory()->create([
            'departemen_id' => $departemenRef->id,
        ]);
        
        $karyawan = Karyawan::factory()->create([
            'departemen_id' => $departemenRef->id,
            'jabatan_id' => $jabatan->id,
        ]);
        
        $data = [
            'nama' => 'Updated Departemen Name',
            'kode' => 'UPDATED',
            'deskripsi' => 'Updated description',
            'kepala_departemen_id' => $karyawan->id,
        ];

        // Mock the route parameter
        $request = new UpdateDepartemenRequest();
        $request->setRouteResolver(function () use ($departemen) {
            $route = new \Illuminate\Routing\Route('PUT', '/departemen/{id}', []);
            $route->bind(\Illuminate\Http\Request::create('/departemen/'.$departemen->id, 'PUT'));
            return $route;
        });
        
        $validator = Validator::make($data, $request->rules());

        $this->assertFalse($validator->fails());
    }

    /** @test */
    public function update_departemen_request_validation_fails_without_nama()
    {
        $departemen = Departemen::factory()->create();
        
        $data = [
            'kode' => 'UPDATED',
            'deskripsi' => 'Updated description',
        ];

        // Mock the route parameter
        $request = new UpdateDepartemenRequest();
        $request->setRouteResolver(function () use ($departemen) {
            $route = new \Illuminate\Routing\Route('PUT', '/departemen/{id}', []);
            $route->bind(\Illuminate\Http\Request::create('/departemen/'.$departemen->id, 'PUT'));
            return $route;
        });
        
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('nama', $validator->errors()->messages());
    }

    /** @test */
    public function update_departemen_request_validation_fails_with_duplicate_kode()
    {
        $existingDepartemen1 = Departemen::factory()->create([
            'nama' => 'Departemen 1',
            'kode' => 'DEPT1',
        ]);
        
        $existingDepartemen2 = Departemen::factory()->create([
            'nama' => 'Departemen 2',
            'kode' => 'DEPT2',
        ]);

        $data = [
            'nama' => 'Updated Departemen',
            'kode' => 'DEPT1', // This already exists for another departemen
            'deskripsi' => 'Updated description',
        ];

        // Mock the route parameter for departemen2 trying to use dept1's code
        $request = new UpdateDepartemenRequest();
        $request->setRouteResolver(function () use ($existingDepartemen2) {
            $route = new \Illuminate\Routing\Route('PUT', '/departemen/{id}', []);
            $route->bind(\Illuminate\Http\Request::create('/departemen/'.$existingDepartemen2->id, 'PUT'));
            return $route;
        });
        
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('kode', $validator->errors()->messages());
    }

    /** @test */
    public function update_departemen_request_validation_passes_when_updating_same_record()
    {
        $departemen = Departemen::factory()->create([
            'nama' => 'Original Name',
            'kode' => 'ORIG',
            'deskripsi' => 'Original description',
        ]);

        $data = [
            'nama' => 'Updated Name',
            'kode' => 'ORIG', // Same code as original, should pass
            'deskripsi' => 'Updated description',
        ];

        // Mock the route parameter
        $request = new UpdateDepartemenRequest();
        $request->setRouteResolver(function () use ($departemen) {
            $route = new \Illuminate\Routing\Route('PUT', '/departemen/{id}', []);
            $route->bind(\Illuminate\Http\Request::create('/departemen/'.$departemen->id, 'PUT'));
            return $route;
        });
        
        $validator = Validator::make($data, $request->rules());

        $this->assertFalse($validator->fails());
    }

    /** @test */
    public function update_departemen_request_validation_fails_with_invalid_kepala_departemen_id()
    {
        $departemen = Departemen::factory()->create();
        
        $data = [
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
            'kepala_departemen_id' => 99999, // Non-existent ID
        ];

        // Mock the route parameter
        $request = new UpdateDepartemenRequest();
        $request->setRouteResolver(function () use ($departemen) {
            $route = new \Illuminate\Routing\Route('PUT', '/departemen/{id}', []);
            $route->bind(\Illuminate\Http\Request::create('/departemen/'.$departemen->id, 'PUT'));
            return $route;
        });
        
        $validator = Validator::make($data, $request->rules());

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('kepala_departemen_id', $validator->errors()->messages());
    }
}