<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gaji extends Model
{
    use HasFactory;

    protected $table = 'gajis';

    protected $fillable = [
        'karyawan_id',
        'periode',
        'gaji_pokok',
        'tunjangan_jabatan',
        'tunjangan_transport',
        'tunjangan_makan',
        'tunjangan_lain',
        'lembur',
        'pajak',
        'bpjs_kesehatan',
        'bpjs_ketenagakerjaan',
        'potongan_lain',
        'total_gaji',
        'status_pembayaran',
        'tanggal_pembayaran',
        'keterangan',
    ];

    protected $casts = [
        'karyawan_id' => 'integer',
        'gaji_pokok' => 'decimal:2',
        'tunjangan_jabatan' => 'decimal:2',
        'tunjangan_transport' => 'decimal:2',
        'tunjangan_makan' => 'decimal:2',
        'tunjangan_lain' => 'decimal:2',
        'lembur' => 'decimal:2',
        'pajak' => 'decimal:2',
        'bpjs_kesehatan' => 'decimal:2',
        'bpjs_ketenagakerjaan' => 'decimal:2',
        'potongan_lain' => 'decimal:2',
        'total_gaji' => 'decimal:2',
        'tanggal_pembayaran' => 'date',
    ];

    // Relasi
    public function karyawan()
    {
        return $this->belongsTo(Karyawan::class);
    }
    
    // Scope
    public function scopeDibayar($query)
    {
        return $query->where('status_pembayaran', 'Dibayar');
    }

    public function scopePeriode($query, $periode)
    {
        return $query->where('periode', $periode);
    }
}