<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ActividadController extends Controller
{
    public function index(Request $request): Response
    {
        $actividades = Actividad::query()
            ->when($request->search, fn ($q, $search) => $q->where('actividad', 'like', "%{$search}%"))
            ->orderBy('actividad')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Actividades/Index', [
            'actividades' => $actividades,
            'filters' => $request->only('search'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'actividad' => ['required', 'string', 'max:30', 'unique:actividades,actividad'],
            'estado' => ['boolean'],
        ]);

        Actividad::create([...$validated, 'es_personalizada' => false]);

        return back()->with('success', 'Actividad agregada al catálogo.');
    }

    public function update(Request $request, Actividad $actividad): RedirectResponse
    {
        $validated = $request->validate([
            'actividad' => ['required', 'string', 'max:30', 'unique:actividades,actividad,' . $actividad->id],
            'estado' => ['boolean'],
        ]);

        $actividad->update($validated);

        return back()->with('success', 'Actividad actualizada.');
    }

    public function destroy(Actividad $actividad): RedirectResponse
    {
        $actividad->delete();

        return back()->with('success', 'Actividad eliminada.');
    }
}
