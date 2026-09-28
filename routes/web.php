<?php

use App\Http\Controllers\ActividadController;
use App\Http\Controllers\ActividadEstudianteController;
use App\Http\Controllers\AnalisisHorasController;
use App\Http\Controllers\ArchivosEstudianteController;
use App\Http\Controllers\CarrerasController;
use App\Http\Controllers\DashboardActividadesController;
use App\Http\Controllers\EstudiantesController;
use App\Http\Controllers\FacultadesController;
use App\Http\Controllers\MateriasController;
use App\Http\Controllers\PensumController;
use App\Http\Controllers\GoogleDriveController;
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
    Route::post('estudiantes/{estudiante}/analizar-horas', [AnalisisHorasController::class, 'analizar'])
        ->name('estudiantes.analizar-horas');

    // Catálogo general de actividades
    Route::resource('actividades', ActividadController::class)->except(['show', 'create', 'edit']);

    // Actividades realizadas por cada estudiante (rutas anidadas)
    Route::prefix('estudiantes/{estudiante}/actividades')
        ->name('estudiantes.actividades.')
        ->group(function () {
            Route::get('/', [ActividadEstudianteController::class, 'index'])->name('index');
            Route::get('/crear', [ActividadEstudianteController::class, 'create'])->name('create');
            Route::post('/', [ActividadEstudianteController::class, 'store'])->name('store');
            Route::get('/{actividad}/editar', [ActividadEstudianteController::class, 'edit'])->name('edit');
            Route::put('/{actividad}', [ActividadEstudianteController::class, 'update'])->name('update');
            Route::delete('/{actividad}', [ActividadEstudianteController::class, 'destroy'])->name('destroy');
        });
    Route::get('drive/sincronizacion', [GoogleDriveController::class, 'index'])->name('drive.index');
    Route::get('auth/google/redirect', [GoogleDriveController::class, 'redirect'])->name('google.redirect');
    Route::get('auth/google/callback', [GoogleDriveController::class, 'callback'])->name('google.callback');
    Route::post('drive/subir', [GoogleDriveController::class, 'subir'])->name('drive.subir');
    Route::post('drive/descargar', [GoogleDriveController::class, 'descargar'])->name('drive.descargar');
    Route::get('drive/estado', [GoogleDriveController::class, 'estado'])->name('drive.estado');

    // Dashboard de alertas
    Route::get('dashboard/alertas-actividades', [DashboardActividadesController::class, 'index'])
        ->name('dashboard.alertas-actividades');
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
