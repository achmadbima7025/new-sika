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
        Schema::create('cuti', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('karyawan_id');
            $table->enum('jenis_cuti', ['Tahunan', 'Sakit', 'Hamil/Melahirkan', 'Besar', 'Kecil', 'Keagamaan', 'Lainnya'])->default('Tahunan');
            $table->date('tanggal_mulai');
            $table->date('tanggal_selesai');
            $table->integer('lama_cuti'); // Dalam hari
            $table->text('keterangan');
            $table->enum('status', ['Diajukan', 'Disetujui', 'Ditolak', 'Dibatalkan'])->default('Diajukan');
            $table->date('tanggal_pengajuan');
            $table->unsignedBigInteger('disetujui_oleh')->nullable(); // Karyawan yang menyetujui
            $table->text('catatan_penolakan')->nullable(); // Jika ditolak
            $table->foreign('karyawan_id')->references('id')->on('karyawans')->onDelete('cascade');
            $table->foreign('disetujui_oleh')->references('id')->on('karyawans')->onDelete('set null');
            $table->timestamps();
            
            // Indeks
            $table->index(['karyawan_id']);
            $table->index(['status']);
            $table->index(['tanggal_pengajuan']);
            $table->index(['tanggal_mulai', 'tanggal_selesai']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cuti');
    }
};
