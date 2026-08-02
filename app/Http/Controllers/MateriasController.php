<?php

namespace App\Http\Controllers;

use App\Models\Materias;
use App\Models\Carreras;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class MateriasController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $materias = Materias::with('carrera')
            ->when($search, function ($query, $search) {
                $query->where('nombre', 'like', "%{$search}%")
                    ->orWhereHas('carrera', function ($q) use ($search) {
                        $q->where('nombre', 'like', "%{$search}%");
                    });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString(); // Conserva el parámetro ?search en los links de paginación

        return Inertia::render('Materias/Index', [
            'materias' => $materias,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Materias/Create', [
            'carreras' => Carreras::where('estado', true)->get(['id', 'nombre']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:100'],
            'carrera_id' => ['required', 'exists:carreras,id'],
            'estado' => ['boolean'],
        ]);

        Materias::create($validated);

        return redirect()->route('materias.index')
            ->with('success', 'Materias creada correctamente.');
    }

    public function edit(Materias $materia): Response
    {
        return Inertia::render('Materias/Edit', [
            'materia' => $materia,
            'carreras' => Carreras::where('estado', true)->get(['id', 'nombre']),
        ]);
    }

    public function update(Request $request, Materias $materia): RedirectResponse
    {
        $validated = $request->validate([
            'codigo' => ['required', 'string', 'max:15', Rule::unique('materias')->ignore($materia->id)],
            'nombre' => ['required', 'string', 'max:100'],
            'creditos' => ['required', 'integer', 'min:1', 'max:10'],
            'carreras_id' => ['required', 'exists:carreras,id'],
            'estado' => ['boolean'],
        ]);

        $materia->update($validated);

        return redirect()->route('materias.index')
            ->with('success', 'Materias actualizada correctamente.');
    }

    public function destroy(Materias $materia): RedirectResponse
    {
        $materia->delete();

        return redirect()->route('materias.index')
            ->with('success', 'Materias eliminada correctamente.');
    }
}
