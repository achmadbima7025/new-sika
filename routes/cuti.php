<?php

use App\Http\Controllers\Cuti\CutiController;
use Illuminate\Support\Facades\Route;

// Routes for cuti management
Route::prefix('cuti')->name('cuti.')->group(function () {
    Route::get('/', [CutiController::class, 'index'])->name('index');
    Route::get('/create', [CutiController::class, 'create'])->name('create');
    Route::post('/', [CutiController::class, 'store'])->name('store');
    Route::get('/{id}', [CutiController::class, 'show'])->name('show');
    Route::get('/{id}/edit', [CutiController::class, 'edit'])->name('edit');
    Route::put('/{id}', [CutiController::class, 'update'])->name('update');
    Route::delete('/{id}', [CutiController::class, 'destroy'])->name('destroy');
    Route::post('/{id}/approve', [CutiController::class, 'approve'])->name('approve');
    Route::post('/{id}/reject', [CutiController::class, 'reject'])->name('reject');
    Route::post('/{id}/cancel', [CutiController::class, 'cancel'])->name('cancel');
    Route::post('/import', [CutiController::class, 'import'])->name('import');
    
    // Routes for cuti by karyawan
    Route::get('/karyawan/{karyawanId}', [CutiController::class, 'byKaryawan'])->name('byKaryawan');
});