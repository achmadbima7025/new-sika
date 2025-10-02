<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Karyawan extends Model
{
    use HasFactory;

    protected $table = 'karyawans';

    protected $fillable = [
        'user_id',
        'nip',
        'nik',
        'nama',
        'jenis_kelamin',
        'tempat_lahir',
        'tgl_lahir',
        'agama',
        'status_pernikahan',
        'alamat',
        'telp',
        'email_pribadi',
        'foto',
        'status_karyawan',
        'tanggal_masuk',
        'tanggal_keluar',
        'departemen_id',
        'jabatan_id',
        'atasan_langsung_id',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($karyawan) {
            // Generate NIP automatically if not provided
            if (empty($karyawan->nip)) {
                $karyawan->nip = self::generateUniqueNIP();
            }
        });
    }

    /**
     * Generate a unique NIP (Nomor Induk Pegawai)
     *
     * @return string
     */
    private static function generateUniqueNIP(): string
    {
        // Format: KAR-[YEAR]-[INCREMENTAL_NUMBER]
        $year = date('Y');
        $prefix = "KAR-{$year}";

        // Find the highest existing number for this year
        $latestKaryawan = self::where('nip', 'like', "{$prefix}-%")
            ->orderBy('nip', 'desc')
            ->first();

        $nextNumber = 1;
        if ($latestKaryawan) {
            // Extract the number from the NIP
            $parts = explode('-', $latestKaryawan->nip);
            if (isset($parts[2])) {
                $nextNumber = (int) $parts[2] + 1;
            }
        }

        // Format the number with leading zeros (e.g., 0001, 0002, etc.)
        $formattedNumber = str_pad($nextNumber, 4, '0', STR_PAD_LEFT);

        return "{$prefix}-{$formattedNumber}";
    }

    protected $casts = [
        'user_id' => 'integer',
        'tgl_lahir' => 'date',
        'tanggal_masuk' => 'date',
        'tanggal_keluar' => 'date',
        'departemen_id' => 'integer',
        'jabatan_id' => 'integer',
        'atasan_langsung_id' => 'integer',
    ];

    // Relasi
    public function user()
    {
        return $this->belongsTo(\App\Models\User::class);
    }

    public function departemen()
    {
        return $this->belongsTo(Departemen::class);
    }

    public function jabatan()
    {
        return $this->belongsTo(Jabatan::class);
    }

    public function atasanLangsung()
    {
        return $this->belongsTo(Karyawan::class, 'atasan_langsung_id');
    }

    public function bawahan()
    {
        return $this->hasMany(Karyawan::class, 'atasan_langsung_id');
    }

    public function kontraks()
    {
        return $this->hasMany(Kontrak::class);
    }

    public function kehadirans()
    {
        return $this->hasMany(Kehadiran::class);
    }

    public function cutis()
    {
        return $this->hasMany(Cuti::class);
    }

    public function keluargas()
    {
        return $this->hasMany(Keluarga::class);
    }

    public function pendidikans()
    {
        return $this->hasMany(Pendidikan::class);
    }

    public function gajis()
    {
        return $this->hasMany(Gaji::class);
    }

    // Scope
    public function scopeAktif($query)
    {
        return $query->where('status_karyawan', 'Aktif');
    }

    public function scopePerDepartemen($query, $departemenId)
    {
        return $query->where('departemen_id', $departemenId);
    }
}
