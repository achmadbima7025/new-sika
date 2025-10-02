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
        Schema::create('kontraks', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('karyawan_id');
            $table->enum('jenis_kontrak', ['PKWT', 'PKWTT', 'Magang', 'Freelance'])->default('PKWT');
            $table->string('nomor_kontrak')->unique();
            $table->date('tanggal_mulai');
            $table->date('tanggal_selesai')->nullable();
            $table->enum('status', ['Aktif', 'Selesai', 'Perpanjang', 'Diperpanjang'])->default('Aktif');
            $table->string('file_kontrak')->nullable(); // Path ke file kontrak
            $table->text('keterangan')->nullable();
            $table->foreign('karyawan_id')->references('id')->on('karyawans')->onDelete('cascade');
            $table->timestamps();
            
            // Indeks
            $table->index(['karyawan_id']);
            $table->index(['tanggal_mulai', 'tanggal_selesai']);
            $table->index(['status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('kontraks');
    }
};
