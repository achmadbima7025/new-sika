<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('karyawans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable(); // Jika karyawan juga punya akun login
            $table->string('nip')->unique()->nullable(); // Nomor Induk Pegawai
            $table->string('nik')->unique(); // Nomor Induk Kependudukan
            $table->string('nama');
            $table->enum('jenis_kelamin', ['L', 'P'])->nullable();
            $table->string('tempat_lahir')->nullable();
            $table->date('tgl_lahir')->nullable();
            $table->string('agama')->nullable();
            $table->enum('status_pernikahan', ['Belum Kawin', 'Kawin', 'Cerai Hidup', 'Cerai Mati'])->default('Belum Kawin');
            $table->text('alamat')->nullable();
            $table->string('telp')->nullable();
            $table->string('email_pribadi')->nullable();
            $table->string('foto')->nullable();
            $table->enum('status_karyawan', ['Aktif', 'Tidak Aktif', 'Kontrak', 'Magang', 'Probation'])->default('Aktif');
            $table->date('tanggal_masuk');
            $table->date('tanggal_keluar')->nullable();
            $table->unsignedBigInteger('departemen_id');
            $table->unsignedBigInteger('jabatan_id');
            $table->unsignedBigInteger('atasan_langsung_id')->nullable();
            // Foreign key constraint akan ditambahkan nanti setelah tabel referensi dibuat
            $table->timestamps();
            
            // Indeks untuk kolom yang sering digunakan dalam pencarian
            $table->index(['status_karyawan']);
            $table->index(['departemen_id']);
            $table->index(['jabatan_id']);
            $table->index(['tanggal_masuk']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('karyawans');
    }
};
