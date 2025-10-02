<?php

namespace Database\Factories;

use App\Models\Jabatan;
use Illuminate\Database\Eloquent\Factories\Factory;

class JabatanFactory extends Factory
{
    protected $model = Jabatan::class;

    public function definition(): array
    {
        return [
            'nama' => $this->faker->unique()->jobTitle,
            'kode' => $this->faker->unique()->lexify('???'),
            'deskripsi' => $this->faker->optional()->paragraph,
            'departemen_id' => null, // Will be set when needed to avoid circular dependencies
        ];
    }
}