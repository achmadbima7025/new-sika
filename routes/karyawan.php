<?php

use App\Http\Controllers\Karyawan\KaryawanController;
use Illuminate\Support\Facades\Route;

// Routes for karyawan management
Route::prefix('karyawan')->name('karyawan.')->group(function () {
    Route::get('/', [KaryawanController::class, 'index'])->name('index');
    Route::get('/create', [KaryawanController::class, 'create'])->name('create');
    Route::post('/', [KaryawanController::class, 'store'])->name('store');
    Route::get('/{id}', [KaryawanController::class, 'show'])->name('show');
    Route::get('/{id}/edit', [KaryawanController::class, 'edit'])->name('edit');
    Route::put('/{id}', [KaryawanController::class, 'update'])->name('update');
    Route::delete('/{id}', [KaryawanController::class, 'destroy'])->name('destroy');
    Route::get('/status/{status}', [KaryawanController::class, 'getByStatus'])->name('byStatus');
    Route::get('/departemen/{departemenId}', [KaryawanController::class, 'getByDepartemen'])->name('byDepartemen');
    Route::get('/search', [KaryawanController::class, 'search'])->name('search');
    Route::get('/api/search-for-selection', [KaryawanController::class, 'searchForSelection'])->name('searchForSelection');
    
    // Related resources routes
    Route::get('/{id}/kontraks', [KaryawanController::class, 'kontraks'])->name('kontraks');
    Route::post('/{id}/kontraks', [KaryawanController::class, 'storeKontrak'])->name('kontraks.store');
    Route::put('/{id}/kontraks/{kontrak}', [KaryawanController::class, 'updateKontrak'])->name('kontraks.update');
    Route::delete('/{id}/kontraks/{kontrak}', [KaryawanController::class, 'destroyKontrak'])->name('kontraks.destroy');
    
    Route::get('/{id}/pendidikans', [KaryawanController::class, 'pendidikans'])->name('pendidikans');
    Route::post('/{id}/pendidikans', [KaryawanController::class, 'storePendidikan'])->name('pendidikans.store');
    Route::put('/{id}/pendidikans/{pendidikan}', [KaryawanController::class, 'updatePendidikan'])->name('pendidikans.update');
    Route::delete('/{id}/pendidikans/{pendidikan}', [KaryawanController::class, 'destroyPendidikan'])->name('pendidikans.destroy');
    
    Route::get('/{id}/keluargas', [KaryawanController::class, 'keluargas'])->name('keluargas');
    Route::post('/{id}/keluargas', [KaryawanController::class, 'storeKeluarga'])->name('keluargas.store');
    Route::put('/{id}/keluargas/{keluarga}', [KaryawanController::class, 'updateKeluarga'])->name('keluargas.update');
    Route::delete('/{id}/keluargas/{keluarga}', [KaryawanController::class, 'destroyKeluarga'])->name('keluargas.destroy');
});
