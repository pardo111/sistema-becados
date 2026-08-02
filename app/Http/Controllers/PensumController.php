<?php

namespace App\Http\Controllers;

use App\Models\Pensum;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class PensumController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');

        $pensums = Pensum::when($search, function ($query, $search) {
                $query->where('nombre', 'like', "%{$search}%")
                    ->orWhere('anio', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10);

            // dd();
        return Inertia::render('Pensums/Index', [
            'pensums' => $pensums,
            'filters' => [
                'search' => $search ?? '',
            ],
        ]);
    }
    public function create(): Response
    {
        return Inertia::render('Pensums/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ano_plan' => ['required', 'integer', 'digits:4', 'min:2000', 'max:2099'],
            'estado' => ['boolean'],
        ]);

        Pensum::create($validated);

        return redirect()->route('pensums.index')
            ->with('success', 'Pensum creado correctamente.');
    }

    public function edit(Pensum $pensum): Response
    {
        return Inertia::render('Pensums/Edit', [
            'pensum' => $pensum,
        ]);
    }

    public function update(Request $request, Pensum $pensum): RedirectResponse
    {
        $validated = $request->validate([
            'ciclo' => ['required', 'integer', 'min:1', 'max:20'],
            'ano_plan' => ['required', 'integer', 'digits:4', 'min:2000', 'max:2099'],
            'estado' => ['boolean'],
        ]);

        $pensum->update($validated);

        return redirect()->route('pensums.index')
            ->with('success', 'Pensum actualizado correctamente.');
    }

    public function destroy(Pensum $pensum): RedirectResponse
    {
        $pensum->delete();

        return redirect()->route('pensums.index')
            ->with('success', 'Pensum eliminado correctamente.');
    }
}
