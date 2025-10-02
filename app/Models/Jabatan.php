<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Jabatan extends Model
{
    use HasFactory;

    protected $table = 'jabatans';

    protected $fillable = [
        'nama',
        'kode',
        'deskripsi',
        'gaji_pokok',
        'departemen_id',
    ];

    protected $casts = [
        'gaji_pokok' => 'decimal:2',
        'departemen_id' => 'integer',
    ];

    // Relasi
    public function departemen()
    {
        return $this->belongsTo(Departemen::class);
    }

    public function karyawans()
    {
        return $this->hasMany(Karyawan::class);
    }
}