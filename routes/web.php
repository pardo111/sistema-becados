<?php

use App\Http\Controllers\ArchivosEstudianteController;
use App\Http\Controllers\CarrerasController;
use App\Http\Controllers\EstudiantesController;
use App\Http\Controllers\FacultadesController;
use App\Http\Controllers\MateriasController;
use App\Http\Controllers\PensumController;

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('pensums', PensumController::class)->except(['show']);
    Route::resource('carreras', CarrerasController::class)->except(['show']);
    Route::resource('facultades', FacultadesController::class)->except(['show']);
    Route::resource('materias', MateriasController::class)->except(['show']);

    Route::resource('estudiantes', EstudiantesController::class);
    Route::post('estudiantes/{estudiante}/foto', [EstudiantesController::class, 'updateFoto'])
        ->name('estudiantes.foto');
    Route::resource('documentos-ciclo', ArchivosEstudianteController::class)->except(['show']);
});

require __DIR__ . '/auth.php';
