<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreEstudianteRequest;
use App\Http\Requests\UpdateEstudianteRequest;
use App\Http\Requests\UpdateFotoPerfilRequest;
use App\Models\Carreras;
use App\Models\Estudiantes;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Storage;


class EstudiantesController extends Controller
{
    /**
     * Muestra el listado de estudiantes.
     */
    public function index(Request $request): Response
    {
        $estudiantes = Estudiantes::query()
            ->with('carrera:id,nombre')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nombres', 'like', "%{$search}%")
                        ->orWhere('apellidos', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($request->carrera_id, function ($query, $carreraId) {
                $query->where('carrera_id', $carreraId);
            })
            ->orderBy('id', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Estudiantes/Index', [
            'estudiantes' => $estudiantes,
            'filters' => $request->only(['search', 'carrera_id']),
            'carreras' => Carreras::select('id', 'nombre')->orderBy('nombre')->get(),
        ]);
    }

    /**
     * Muestra el formulario de creación.
     */
    public function create(): Response
    {
        return Inertia::render('Estudiantes/Create', [
            'carreras' => Carreras::select('id', 'nombre')->orderBy('nombre')->get(),
        ]);
    }

    /**
     * Guarda un nuevo estudiante.
     */
    public function store(StoreEstudianteRequest $request): RedirectResponse
    {
        Estudiantes::create($request->validated());

        return redirect()
            ->route('estudiantes.index')
            ->with('success', 'Estudiante creado correctamente.');
    }

    /**
     * Muestra el detalle de un estudiante.
     */
    public function show(Estudiantes $estudiante): Response
    {
        return Inertia::render('Estudiantes/Show', [
            'estudiante' => $estudiante->load(['carrera', 'archivo']),
        ]);
    }

    public function updateFoto(UpdateFotoPerfilRequest $request, Estudiantes $estudiante): RedirectResponse
{
    // Elimina la foto anterior si existe
    if ($estudiante->foto_perfil) {
        Storage::disk('public')->delete($estudiante->foto_perfil);
    }

    $path = $request->file('foto')->store('estudiantes/fotos', 'public');

    $estudiante->update(['foto_perfil' => $path]);

    return back()->with('success', 'Foto de perfil actualizada correctamente.');
}
    /**
     * Muestra el formulario de edición.
     */
    public function edit(Estudiantes $estudiante): Response
    {
        return Inertia::render('Estudiantes/Edit', [
            'estudiante' => $estudiante,
            'carreras' => Carreras::select('id', 'nombre')->orderBy('nombre')->get(),
        ]);
    }

    /**
     * Actualiza un estudiante existente.
     */
    public function update(UpdateEstudianteRequest $request, Estudiantes $estudiante): RedirectResponse
    {
        $estudiante->update($request->validated());

        return redirect()
            ->route('estudiantes.index')
            ->with('success', 'Estudiante actualizado correctamente.');
    }

    /**
     * Elimina un estudiante.
     */
    public function destroy(Estudiantes $estudiante): RedirectResponse
    {
        $estudiante->delete();

        return redirect()
            ->route('estudiantes.index')
            ->with('success', 'Estudiante eliminado correctamente.');
    }
}
