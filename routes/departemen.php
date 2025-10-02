<?php

use App\Http\Controllers\Departemen\DepartemenController;
use Illuminate\Support\Facades\Route;

// Routes for departemen management
Route::prefix('departemen')->name('departemen.')->group(function () {
    Route::get('/', [DepartemenController::class, 'index'])->name('index');
    Route::get('/create', [DepartemenController::class, 'create'])->name('create');
    Route::post('/', [DepartemenController::class, 'store'])->name('store');
    Route::get('/{id}', [DepartemenController::class, 'show'])->name('show');
    Route::get('/{id}/edit', [DepartemenController::class, 'edit'])->name('edit');
    Route::put('/{id}', [DepartemenController::class, 'update'])->name('update');
    Route::delete('/{id}', [DepartemenController::class, 'destroy'])->name('destroy');
    Route::get('/search', [DepartemenController::class, 'search'])->name('search');
});