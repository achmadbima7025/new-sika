<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
require __DIR__.'/karyawan.php';
require __DIR__.'/departemen.php';
require __DIR__.'/jabatan.php';
require __DIR__.'/gaji.php';
require __DIR__.'/kehadiran.php';
require __DIR__.'/cuti.php';
