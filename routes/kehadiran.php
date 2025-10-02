<?php

use App\Http\Controllers\Kehadiran\KehadiranController;
use Illuminate\Support\Facades\Route;

// Routes for kehadiran management
Route::prefix('kehadiran')->name('kehadiran.')->group(function () {
    Route::get('/', [KehadiranController::class, 'index'])->name('index');
    Route::get('/create', [KehadiranController::class, 'create'])->name('create');
    Route::post('/', [KehadiranController::class, 'store'])->name('store');
    Route::get('/{id}', [KehadiranController::class, 'show'])->name('show');
    Route::get('/{id}/edit', [KehadiranController::class, 'edit'])->name('edit');
    Route::put('/{id}', [KehadiranController::class, 'update'])->name('update');
    Route::delete('/{id}', [KehadiranController::class, 'destroy'])->name('destroy');
    Route::post('/generate', [KehadiranController::class, 'generate'])->name('generate');
    Route::post('/import', [KehadiranController::class, 'import'])->name('import');
    
    // Routes for kehadiran by karyawan
    Route::get('/karyawan/{karyawanId}', [KehadiranController::class, 'byKaryawan'])->name('byKaryawan');
});