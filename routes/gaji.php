<?php

use App\Http\Controllers\Gaji\GajiController;
use Illuminate\Support\Facades\Route;

// Routes for gaji management
Route::prefix('gaji')->name('gaji.')->group(function () {
    Route::get('/', [GajiController::class, 'index'])->name('index');
    Route::get('/create', [GajiController::class, 'create'])->name('create');
    Route::post('/', [GajiController::class, 'store'])->name('store');
    Route::get('/{id}', [GajiController::class, 'show'])->name('show');
    Route::get('/{id}/edit', [GajiController::class, 'edit'])->name('edit');
    Route::put('/{id}', [GajiController::class, 'update'])->name('update');
    Route::delete('/{id}', [GajiController::class, 'destroy'])->name('destroy');
    Route::post('/{id}/mark-as-paid', [GajiController::class, 'markAsPaid'])->name('markAsPaid');
    Route::post('/generate', [GajiController::class, 'generate'])->name('generate');
    
    // Routes for gaji by karyawan
    Route::get('/karyawan/{karyawanId}', [GajiController::class, 'byKaryawan'])->name('byKaryawan');
});