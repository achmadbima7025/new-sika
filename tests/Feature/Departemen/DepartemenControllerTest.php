<?php

namespace Tests\Feature\Departemen;

use Tests\TestCase;
use App\Models\Departemen;
use App\Models\Karyawan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;

class DepartemenControllerTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    /** @test */
    public function it_redirects_guests_to_login_page()
    {
        $response = $this->get('/departemen');

        $response->assertRedirect(route('login'));
    }

    /** @test */
    public function it_allows_authenticated_users_to_view_departemen_index()
    {
        $this->actingAs($this->user);

        $response = $this->get('/departemen');

        $response->assertOk();
        $response->assertViewIs('app');
    }

    /** @test */
    public function it_allows_authenticated_users_to_view_create_departemen_page()
    {
        $this->actingAs($this->user);

        $response = $this->get('/departemen/create');

        $response->assertOk();
        $response->assertViewIs('app');
    }

    /** @test */
    public function it_allows_authenticated_users_to_create_departemen()
    {
        $this->actingAs($this->user);

        $data = [
            'nama' => 'Departemen Teknologi Informasi',
            'kode' => 'TI',
            'deskripsi' => 'Departemen Teknologi Informasi',
        ];

        $response = $this->post('/departemen', $data);

        $response->assertRedirect();
        $response->assertSessionHas('message', 'Departemen berhasil ditambahkan');

        $this->assertDatabaseHas('departemens', [
            'nama' => 'Departemen Teknologi Informasi',
            'kode' => 'TI',
            'deskripsi' => 'Departemen Teknologi Informasi',
        ]);
    }

    /** @test */
    public function it_validates_create_departemen_request()
    {
        $this->actingAs($this->user);

        $response = $this->post('/departemen', [
            'nama' => '', // Required field
            'kode' => '', // Required field
        ]);

        $response->assertSessionHasErrors(['nama', 'kode']);
    }

    /** @test */
    public function it_allows_authenticated_users_to_view_departemen_show()
    {
        $this->actingAs($this->user);

        $departemen = Departemen::factory()->create();

        $response = $this->get("/departemen/{$departemen->id}");

        $response->assertOk();
        $response->assertViewIs('app');
    }

    /** @test */
    public function it_returns_404_when_departemen_not_found()
    {
        $this->actingAs($this->user);

        $response = $this->get('/departemen/999');

        $response->assertNotFound();
    }

    /** @test */
    public function it_allows_authenticated_users_to_view_edit_departemen_page()
    {
        $this->actingAs($this->user);

        $departemen = Departemen::factory()->create();

        $response = $this->get("/departemen/{$departemen->id}/edit");

        $response->assertOk();
        $response->assertViewIs('app');
    }

    /** @test */
    public function it_allows_authenticated_users_to_update_departemen()
    {
        $this->actingAs($this->user);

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

        $response = $this->put("/departemen/{$departemen->id}", $data);

        $response->assertRedirect();
        $response->assertSessionHas('message', 'Departemen berhasil diperbarui');

        $this->assertDatabaseHas('departemens', [
            'id' => $departemen->id,
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
            'deskripsi' => 'Updated Description',
        ]);
    }

    /** @test */
    public function it_validates_update_departemen_request()
    {
        $this->actingAs($this->user);

        $departemen = Departemen::factory()->create();

        $response = $this->put("/departemen/{$departemen->id}", [
            'nama' => '', // Required field
            'kode' => '', // Required field
        ]);

        $response->assertSessionHasErrors(['nama', 'kode']);
    }

    /** @test */
    public function it_allows_authenticated_users_to_delete_departemen()
    {
        $this->actingAs($this->user);

        $departemen = Departemen::factory()->create();

        $response = $this->delete("/departemen/{$departemen->id}");

        $response->assertRedirect();
        $response->assertSessionHas('message', 'Departemen berhasil dihapus');

        $this->assertDatabaseMissing('departemens', [
            'id' => $departemen->id,
        ]);
    }

    /** @test */
    public function it_returns_404_when_trying_to_update_nonexistent_departemen()
    {
        $this->actingAs($this->user);

        $data = [
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
        ];

        $response = $this->put('/departemen/999', $data);

        $response->assertRedirect();
        $response->assertSessionHasErrors(['message']);
    }

    /** @test */
    public function it_returns_404_when_trying_to_delete_nonexistent_departemen()
    {
        $this->actingAs($this->user);

        $response = $this->delete('/departemen/999');

        $response->assertRedirect();
        $response->assertSessionHasErrors(['message']);
    }

    /** @test */
    public function it_allows_searching_departemens()
    {
        $this->actingAs($this->user);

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

        $response = $this->get('/departemen?search=Teknologi');

        $response->assertOk();
        $response->assertViewIs('app');
    }

    /** @test */
    public function it_allows_api_json_requests_for_create()
    {
        $this->actingAs($this->user);

        $data = [
            'nama' => 'Departemen Testing API',
            'kode' => 'TEST',
            'deskripsi' => 'Testing API endpoint',
        ];

        $response = $this->postJson('/departemen', $data);

        $response->assertCreated();
        $response->assertJson([
            'message' => 'Departemen berhasil ditambahkan',
        ]);

        $this->assertDatabaseHas('departemens', [
            'nama' => 'Departemen Testing API',
            'kode' => 'TEST',
        ]);
    }

    /** @test */
    public function it_allows_api_json_requests_for_update()
    {
        $this->actingAs($this->user);

        $departemen = Departemen::factory()->create([
            'nama' => 'Original Name',
            'kode' => 'ORIGINAL',
        ]);

        $data = [
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
        ];

        $response = $this->putJson("/departemen/{$departemen->id}", $data);

        $response->assertOk();
        $response->assertJson([
            'message' => 'Departemen berhasil diperbarui',
        ]);

        $this->assertDatabaseHas('departemens', [
            'id' => $departemen->id,
            'nama' => 'Updated Name',
            'kode' => 'UPDATED',
        ]);
    }

    /** @test */
    public function it_allows_api_json_requests_for_delete()
    {
        $this->actingAs($this->user);

        $departemen = Departemen::factory()->create();

        $response = $this->deleteJson("/departemen/{$departemen->id}");

        $response->assertOk();
        $response->assertJson([
            'message' => 'Departemen berhasil dihapus',
        ]);

        $this->assertDatabaseMissing('departemens', [
            'id' => $departemen->id,
        ]);
    }
}