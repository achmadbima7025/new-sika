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
        Schema::create('kehadirans', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('karyawan_id');
            $table->date('tanggal');
            $table->time('jam_masuk')->nullable();
            $table->time('jam_keluar')->nullable();
            $table->enum('status_kehadiran', ['Hadir', 'Izin', 'Sakit', 'Alpa', 'Cuti'])->default('Alpa');
            $table->text('keterangan')->nullable();
            $table->foreign('karyawan_id')->references('id')->on('karyawans')->onDelete('cascade');
            $table->timestamps();
            
            // Indeks
            $table->index(['karyawan_id']);
            $table->index(['tanggal']);
            $table->index(['status_kehadiran']);
            $table->unique(['karyawan_id', 'tanggal']); // Tidak boleh ada kehadiran duplikat untuk tanggal yang sama
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('kehadirans');
    }
};
