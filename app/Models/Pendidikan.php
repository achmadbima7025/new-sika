<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pendidikan extends Model
{
    use HasFactory;

    protected $table = 'pendidikans';

    protected $fillable = [
        'karyawan_id',
        'tingkat',
        'nama_sekolah',
        'jurusan',
        'tahun_masuk',
        'tahun_lulus',
        'nilai',
        'file_ijazah',
        'file_transkrip',
    ];

    protected $casts = [
        'karyawan_id' => 'integer',
        'tahun_masuk' => 'integer',
        'tahun_lulus' => 'integer',
        'nilai' => 'decimal:2',
    ];

    // Relasi
    public function karyawan()
    {
        return $this->belongsTo(Karyawan::class);
    }
    
    // Scope
    public function scopeTingkat($query, $tingkat)
    {
        return $query->where('tingkat', $tingkat);
    }
}