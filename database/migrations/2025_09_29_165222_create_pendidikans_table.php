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
        Schema::create('pendidikans', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('karyawan_id');
            $table->enum('tingkat', ['SD', 'SMP', 'SMA', 'D3', 'S1', 'S2', 'S3'])->default('SMA');
            $table->string('nama_sekolah');
            $table->string('jurusan')->nullable();
            $table->year('tahun_masuk');
            $table->year('tahun_lulus');
            $table->decimal('nilai', 5, 2)->nullable(); // IPK atau NEM
            $table->string('file_ijazah')->nullable();
            $table->string('file_transkrip')->nullable();
            $table->foreign('karyawan_id')->references('id')->on('karyawans')->onDelete('cascade');
            $table->timestamps();
            
            // Indeks
            $table->index(['karyawan_id']);
            $table->index(['tingkat']);
            $table->index(['tahun_lulus']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pendidikans');
    }
};
