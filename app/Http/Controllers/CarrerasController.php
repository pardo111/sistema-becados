<?php

namespace App\Http\Controllers;

use App\Models\Carreras;
use App\Models\Facultades;
use App\Models\Pensum;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class CarrerasController extends Controller
{
    public function index(Request $request): Response
{
    $search = $request->input('search');

    $carreras = Carreras::with(['pensum', 'facultad'])
        ->when($search, function ($query, $search) {
            $query->where('nombre', 'like', "%{$search}%")
                  ->orWhereHas('facultad', function ($q) use ($search) {
                      $q->where('facultad', 'like', "%{$search}%");
                  });
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Carreras/Index', [
        'carreras' => $carreras,
        'filters' => [
            'search' => $search ?? '',
        ],
    ]);
}

    public function create(): Response
    {
        return Inertia::render('Carreras/Create', [
            'pensums' => Pensum::where('estado', true)->get(['id', 'ciclo', 'ano_plan']),
            'facultades' => Facultades::where('estado', true)->get(['id', 'facultad']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:100', 'unique:carreras,nombre'],
            'facultad_id' => [
                'required',
            ],
            'pensum_id' => ['nullable', 'exists:pensums,id'],
        ]);

        Carreras::create($validated);

        return redirect()->route('carreras.index')
            ->with('success', 'Carrera creada correctamente.');
    }

    public function edit(Carreras $carrera): Response
    {
        return Inertia::render('Carreras/Edit', [
            'carrera' => $carrera,
            'pensums' => Pensum::where('estado', true)->get(['id', 'ciclo', 'ano_plan']),
            'facultades' => [
                'ingenieria',
                'medicina',
                'derecho',
                'ciencias_economicas',
                'humanidades',
                'arquitectura'
            ],
        ]);
    }

    public function update(Request $request, Carreras $carrera): RedirectResponse
    {
        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:100', Rule::unique('carreras')->ignore($carrera->id)],
            'facultad' => [
                'required',
                Rule::in(['ingenieria', 'medicina', 'derecho', 'ciencias_economicas', 'humanidades', 'arquitectura'])
            ],
            'pensum_id' => ['nullable', 'exists:pensums,id'],
            'estado' => ['boolean'],
        ]);

        $carrera->update($validated);

        return redirect()->route('carreras.index')
            ->with('success', 'Carrera actualizada correctamente.');
    }

    public function destroy(Carreras $carrera): RedirectResponse
    {
        $carrera->delete();

        return redirect()->route('carreras.index')
            ->with('success', 'Carrera eliminada correctamente.');
    }
}
