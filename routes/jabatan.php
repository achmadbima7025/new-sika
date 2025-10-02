<?php

use App\Http\Controllers\Jabatan\JabatanController;
use Illuminate\Support\Facades\Route;

// Routes for jabatan management
Route::prefix('jabatan')->name('jabatan.')->group(function () {
    Route::get('/', [JabatanController::class, 'index'])->name('index');
    Route::get('/create', [JabatanController::class, 'create'])->name('create');
    Route::post('/', [JabatanController::class, 'store'])->name('store');
    Route::get('/{id}', [JabatanController::class, 'show'])->name('show');
    Route::get('/{id}/edit', [JabatanController::class, 'edit'])->name('edit');
    Route::put('/{id}', [JabatanController::class, 'update'])->name('update');
    Route::delete('/{id}', [JabatanController::class, 'destroy'])->name('destroy');
    Route::get('/search', [JabatanController::class, 'search'])->name('search');
});