<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cuti extends Model
{
    use HasFactory;

    protected $table = 'cuti';

    protected $fillable = [
        'karyawan_id',
        'jenis_cuti',
        'tanggal_mulai',
        'tanggal_selesai',
        'lama_cuti',
        'keterangan',
        'status',
        'tanggal_pengajuan',
        'disetujui_oleh',
        'catatan_penolakan',
    ];

    protected $casts = [
        'karyawan_id' => 'integer',
        'tanggal_mulai' => 'date',
        'tanggal_selesai' => 'date',
        'lama_cuti' => 'integer',
        'tanggal_pengajuan' => 'date',
        'disetujui_oleh' => 'integer',
    ];

    // Relasi
    public function karyawan()
    {
        return $this->belongsTo(Karyawan::class);
    }

    public function perequest()
    {
        return $this->belongsTo(Karyawan::class, 'disetujui_oleh');
    }
    
    // Scope
    public function scopeDisetujui($query)
    {
        return $query->where('status', 'Disetujui');
    }

    public function scopePeriode($query, $tahun)
    {
        return $query->whereYear('tanggal_mulai', $tahun);
    }
}