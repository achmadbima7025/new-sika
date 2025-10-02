<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Kontrak extends Model
{
    use HasFactory;

    protected $table = 'kontraks';

    protected $fillable = [
        'karyawan_id',
        'jenis_kontrak',
        'nomor_kontrak',
        'tanggal_mulai',
        'tanggal_selesai',
        'status',
        'file_kontrak',
        'keterangan',
    ];

    protected $casts = [
        'karyawan_id' => 'integer',
        'tanggal_mulai' => 'date',
        'tanggal_selesai' => 'date',
    ];

    // Relasi
    public function karyawan()
    {
        return $this->belongsTo(Karyawan::class);
    }
    
    // Scope
    public function scopeAktif($query)
    {
        return $query->where('status', 'Aktif');
    }

    public function scopePeriode($query, $tanggal)
    {
        return $query->where('tanggal_mulai', '<=', $tanggal)
                    ->where(function($q) use ($tanggal) {
                        $q->whereNull('tanggal_selesai')
                          ->orWhere('tanggal_selesai', '>=', $tanggal);
                    });
    }
}