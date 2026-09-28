<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreActividadEstudianteRequest;
use App\Http\Requests\UpdateActividadEstudianteRequest;
use App\Models\Actividad;
use App\Models\ActividadEstudiante;
use App\Models\ActividadEstudiante as ActividadEstudianteModel;
use App\Models\Estudiantes;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ActividadEstudianteController extends Controller
{
    public function index(Estudiantes $estudiante): Response
    {
        $registros = $estudiante->actividadesRealizadas()
            ->with('actividad:id,actividad')
            ->orderByDesc('fecha_realizo')
            ->get();

        $cicloActual = ActividadEstudianteModel::calcularCiclo(now());

        return Inertia::render('Estudiantes/Actividades/Index', [
            'estudiante' => $estudiante->only(['id', 'nombres', 'apellidos', 'tipo_beca']),
            'registros' => $registros,
            'horasRequeridas' => $estudiante->horasRequeridas(),
            'horasAcumuladas' => $estudiante->horasAcumuladas($cicloActual),
            'cicloActual' => $cicloActual,
        ]);
    }

    public function create(Estudiantes $estudiante): Response
    {
        return Inertia::render('Estudiantes/Actividades/Create', [
            'estudiante' => $estudiante->only(['id', 'nombres', 'apellidos']),
            'catalogo' => Actividad::where('estado', true)
                ->where('es_personalizada', false)
                ->orderBy('actividad')
                ->get(['id', 'actividad']),
        ]);
    }

    public function store(StoreActividadEstudianteRequest $request, Estudiantes $estudiante): RedirectResponse
    {
        $actividadId = $request->actividad_id;

        if (! $actividadId && $request->nueva_actividad) {
            $actividad = Actividad::firstOrCreate(
                ['actividad' => $request->nueva_actividad],
                ['es_personalizada' => true, 'estado' => true]
            );
            $actividadId = $actividad->id;
        }

        $path = $request->file('comprobante')->store('actividades/comprobantes', 'public');

        ActividadEstudiante::create([
            'actividad_id' => $actividadId,
            'estudiante_id' => $estudiante->id,
            'horas' => $request->horas,
            'fecha_realizo' => $request->fecha_realizo,
            'comprobante_path' => $path,
            'comprobante_tipo' => $request->tipoComprobante(),
            'ciclo' => $request->calcularCiclo(),
        ]);

        return redirect()
            ->route('estudiantes.actividades.index', $estudiante->id)
            ->with('success', 'Actividad registrada correctamente.');
    }

    public function edit(Estudiantes $estudiante, ActividadEstudiante $actividad): Response
    {
        return Inertia::render('Estudiantes/Actividades/Edit', [
            'estudiante' => $estudiante->only(['id', 'nombres', 'apellidos']),
            'registro' => $actividad->load('actividad:id,actividad'),
            'catalogo' => Actividad::where('estado', true)
                ->where('es_personalizada', false)
                ->orderBy('actividad')
                ->get(['id', 'actividad']),
        ]);
    }

    public function update(
        UpdateActividadEstudianteRequest $request,
        Estudiantes $estudiante,
        ActividadEstudiante $actividad
    ): RedirectResponse {
        $actividadId = $request->actividad_id;

        if (! $actividadId && $request->nueva_actividad) {
            $nuevaActividad = Actividad::firstOrCreate(
                ['actividad' => $request->nueva_actividad],
                ['es_personalizada' => true, 'estado' => true]
            );
            $actividadId = $nuevaActividad->id;
        }

        $data = [
            'actividad_id' => $actividadId,
            'horas' => $request->horas,
            'fecha_realizo' => $request->fecha_realizo,
            'ciclo' => $request->calcularCiclo(),
        ];

        if ($request->hasFile('comprobante')) {
            if ($actividad->comprobante_path) {
                Storage::disk('public')->delete($actividad->comprobante_path);
            }

            $data['comprobante_path'] = $request->file('comprobante')->store('actividades/comprobantes', 'public');
            $data['comprobante_tipo'] = $request->tipoComprobante();
        }

        $actividad->update($data);

        return redirect()
            ->route('estudiantes.actividades.index', $estudiante->id)
            ->with('success', 'Actividad actualizada correctamente.');
    }

    public function destroy(Estudiantes $estudiante, ActividadEstudiante $actividad): RedirectResponse
    {
        if ($actividad->comprobante_path) {
            Storage::disk('public')->delete($actividad->comprobante_path);
        }

        $actividad->delete();

        return redirect()
            ->route('estudiantes.actividades.index', $estudiante->id)
            ->with('success', 'Actividad eliminada correctamente.');
    }
}
