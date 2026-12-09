<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', function () {
//     return view('welcome');
// });

/**
 *
 */
Route::get('/', function () {
    return Inertia::render('fracassado');
})->name('home');

Route::get('/fracassado', function () {
    return Inertia::render('fracassado');
})->name('fracassado');
