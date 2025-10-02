<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Menambahkan foreign key constraint setelah semua tabel dibuat
        // Cek apakah foreign key sudah ada sebelum membuatnya untuk mencegah error duplikat
        
        $this->addForeignKeyIfNotExists('karyawans', 'user_id', 'users');
        $this->addForeignKeyIfNotExists('karyawans', 'departemen_id', 'departemens');
        $this->addForeignKeyIfNotExists('karyawans', 'jabatan_id', 'jabatans');
        $this->addForeignKeyIfNotExists('karyawans', 'atasan_langsung_id', 'karyawans');
        
        $this->addForeignKeyIfNotExists('departemens', 'kepala_departemen_id', 'karyawans');
        
        $this->addForeignKeyIfNotExists('jabatans', 'departemen_id', 'departemens');
        
        $this->addForeignKeyIfNotExists('kontraks', 'karyawan_id', 'karyawans');
        
        $this->addForeignKeyIfNotExists('gajis', 'karyawan_id', 'karyawans');
        
        $this->addForeignKeyIfNotExists('kehadirans', 'karyawan_id', 'karyawans');
        
        $this->addForeignKeyIfNotExists('cuti', 'karyawan_id', 'karyawans');
        $this->addForeignKeyIfNotExists('cuti', 'disetujui_oleh', 'karyawans', 'set null');
        
        $this->addForeignKeyIfNotExists('keluargas', 'karyawan_id', 'karyawans');
        
        $this->addForeignKeyIfNotExists('pendidikans', 'karyawan_id', 'karyawans');
    }
    
    private function addForeignKeyIfNotExists($tableName, $columnName, $referencedTable, $onDelete = 'cascade', $referencedColumn = 'id')
    {
        $constraintName = "{$tableName}_{$columnName}_foreign";
        
        $exists = DB::select("
            SELECT CONSTRAINT_NAME 
            FROM information_schema.KEY_COLUMN_USAGE 
            WHERE TABLE_SCHEMA = DATABASE() 
            AND TABLE_NAME = ? 
            AND COLUMN_NAME = ? 
            AND REFERENCED_TABLE_NAME = ?
        ", [$tableName, $columnName, $referencedTable]);
        
        if (empty($exists)) {
            Schema::table($tableName, function (Blueprint $table) use ($columnName, $referencedTable, $onDelete, $constraintName, $referencedColumn) {
                $table->foreign($columnName, $constraintName)->references($referencedColumn)->on($referencedTable)->onDelete($onDelete);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Menghapus foreign key constraint
        Schema::table('pendidikans', function (Blueprint $table) {
            $table->dropForeign(['pendidikans_karyawan_id_foreign']);
        });
        
        Schema::table('keluargas', function (Blueprint $table) {
            $table->dropForeign(['keluargas_karyawan_id_foreign']);
        });
        
        Schema::table('cuti', function (Blueprint $table) {
            $table->dropForeign(['cuti_disetujui_oleh_foreign']);
            $table->dropForeign(['cuti_karyawan_id_foreign']);
        });
        
        Schema::table('kehadirans', function (Blueprint $table) {
            $table->dropForeign(['kehadirans_karyawan_id_foreign']);
        });
        
        Schema::table('gajis', function (Blueprint $table) {
            $table->dropForeign(['gajis_karyawan_id_foreign']);
        });
        
        Schema::table('kontraks', function (Blueprint $table) {
            $table->dropForeign(['kontraks_karyawan_id_foreign']);
        });
        
        Schema::table('jabatans', function (Blueprint $table) {
            $table->dropForeign(['jabatans_departemen_id_foreign']);
        });
        
        Schema::table('departemens', function (Blueprint $table) {
            $table->dropForeign(['departemens_kepala_departemen_id_foreign']);
        });
        
        Schema::table('karyawans', function (Blueprint $table) {
            $table->dropForeign(['karyawans_atasan_langsung_id_foreign']);
            $table->dropForeign(['karyawans_jabatan_id_foreign']);
            $table->dropForeign(['karyawans_departemen_id_foreign']);
        });
    }
};
