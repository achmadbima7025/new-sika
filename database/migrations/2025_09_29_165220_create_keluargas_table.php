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
        Schema::create('keluargas', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('karyawan_id');
            $table->string('nama');
            $table->enum('hubungan', ['Istri', 'Suami', 'Anak', 'Ayah', 'Ibu', 'Saudara'])->default('Anak');
            $table->date('tgl_lahir')->nullable();
            $table->string('pekerjaan')->nullable();
            $table->boolean('status_tanggungan')->default(false); // Apakah menjadi tanggungan untuk pajak
            $table->string('file_ktp')->nullable(); // KTP anggota keluarga
            $table->foreign('karyawan_id')->references('id')->on('karyawans')->onDelete('cascade');
            $table->timestamps();
            
            // Indeks
            $table->index(['karyawan_id']);
            $table->index(['hubungan']);
            $table->index(['status_tanggungan']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('keluargas');
    }
};
