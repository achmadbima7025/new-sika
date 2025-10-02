<?php

namespace Database\Factories;

use App\Models\Departemen;
use Illuminate\Database\Eloquent\Factories\Factory;

class DepartemenFactory extends Factory
{
    protected $model = Departemen::class;

    public function definition(): array
    {
        return [
            'nama' => $this->faker->unique()->sentence(2, true),
            'kode' => $this->faker->unique()->lexify('???'),
            'deskripsi' => $this->faker->optional()->paragraph,
            'kepala_departemen_id' => null, // Will be set separately to avoid circular dependency
        ];
    }
}