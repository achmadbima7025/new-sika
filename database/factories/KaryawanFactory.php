<?php

namespace Database\Factories;

use App\Models\Karyawan;
use Illuminate\Database\Eloquent\Factories\Factory;

class KaryawanFactory extends Factory
{
    protected $model = Karyawan::class;

    public function definition(): array
    {
        static $sequenceCounter = 0; // Static variable to keep track of sequence
        
        $sequenceCounter++;
        $nip = 'KAR-' . date('Y') . '-' . str_pad($sequenceCounter, 4, '0', STR_PAD_LEFT);
        
        return [
            'user_id' => null, // Will be created separately to avoid dependency issues
            'nip' => $nip,
            'nik' => $this->faker->unique()->numerify('###############'), // 15 digits for NIK
            'nama' => $this->faker->name,
            'jenis_kelamin' => $this->faker->randomElement(['L', 'P']),
            'tempat_lahir' => $this->faker->city,
            'tgl_lahir' => $this->faker->date('Y-m-d', '-20 years'),
            'agama' => $this->faker->randomElement(['Islam', 'Kristen', 'Katholik', 'Hindu', 'Buddha', 'Konghucu']),
            'status_pernikahan' => $this->faker->randomElement(['Belum Kawin', 'Kawin', 'Cerai Hidup', 'Cerai Mati']),
            'alamat' => $this->faker->address,
            'telp' => $this->faker->phoneNumber,
            'email_pribadi' => $this->faker->unique()->safeEmail,
            'foto' => null,
            'status_karyawan' => $this->faker->randomElement(['Aktif', 'Tidak Aktif', 'Kontrak', 'Magang', 'Probation']),
            'tanggal_masuk' => $this->faker->date('Y-m-d'),
            'tanggal_keluar' => null,
            'departemen_id' => null, // Will be set when needed to avoid circular dependencies
            'jabatan_id' => null, // Will be set when needed to avoid circular dependencies
            'atasan_langsung_id' => null,
        ];
    }
}