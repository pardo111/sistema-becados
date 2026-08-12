<?php

namespace App\Http\Controllers;

use App\Models\Facultad;
use App\Models\Facultades;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FacultadesController extends Controller
{
    /**
     * Muestra el listado de facultades.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');

        $facultades = Facultades::when($search, function ($query, $search) {
            $query->where('facultad', 'like', "%{$search}%");
        })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Facultades/Index', [
            'facultades' => $facultades,
            'filters' => [
                'search' => $search ?? '',
            ],
        ]);
    }
    /**
     * Muestra el formulario para crear una facultad.
     */
    public function create()
    {
        return Inertia::render('Facultades/Create');
    }

    /**
     * Almacena una nueva facultad en la base de datos.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'facultad' => 'required|string|max:255|unique:facultades,facultad',
            'estado'   => 'boolean',
        ]);

        // Por defecto estado en true si no se envía
        $validated['estado'] = $request->boolean('estado', true);

        Facultades::create($validated);

        return redirect()->route('facultades.index')
            ->with('success', 'Facultad creada correctamente.');
    }

    /**
     * Muestra el formulario para editar una facultad.
     */
    public function edit(int $id)
    {
        return Inertia::render('Facultades/Edit', [
            'facultad' => Facultades::findOrFail($id),
        ]);
    }

    /**
     * Actualiza la facultad especificada.
     */
    public function update(Request $request, int $id)
    {

        $validated = $request->validate([
            'facultad' => 'required|string|max:255|unique:facultades,facultad,' . $id,
        ]);

        $facultad = Facultades::findOrFail($id);
        $facultad->update($validated);

        return redirect()->route('facultades.index')
            ->with('success', 'Facultad actualizada correctamente.');
    }

    /**
     * Elimina la facultad de la base de datos.
     */
    public function destroy(int $id)
    {
        $facultad = Facultades::findOrFail($id);
        $facultad->delete();

        return redirect()->route('facultades.index')
            ->with('success', 'Facultad eliminada correctamente.');
    }
}
