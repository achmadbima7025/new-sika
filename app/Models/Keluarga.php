<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Keluarga extends Model
{
    use HasFactory;

    protected $table = 'keluargas';

    protected $fillable = [
        'karyawan_id',
        'nama',
        'hubungan',
        'tgl_lahir',
        'pekerjaan',
        'status_tanggungan',
        'file_ktp',
    ];

    protected $casts = [
        'karyawan_id' => 'integer',
        'tgl_lahir' => 'date',
        'status_tanggungan' => 'boolean',
    ];

    // Relasi
    public function karyawan()
    {
        return $this->belongsTo(Karyawan::class);
    }
    
    // Scope
    public function scopeTanggungan($query)
    {
        return $query->where('status_tanggungan', true);
    }
}