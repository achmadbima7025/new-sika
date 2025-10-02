<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Departemen extends Model
{
    use HasFactory;

    protected $table = 'departemens';

    protected $fillable = [
        'nama',
        'kode',
        'deskripsi',
        'kepala_departemen_id',
    ];

    protected $casts = [
        'kepala_departemen_id' => 'integer',
    ];

    // Relasi
    public function kepalaDepartemen()
    {
        return $this->belongsTo(Karyawan::class, 'kepala_departemen_id');
    }

    public function jabatans()
    {
        return $this->hasMany(Jabatan::class);
    }

    public function karyawans()
    {
        return $this->hasMany(Karyawan::class);
    }
}