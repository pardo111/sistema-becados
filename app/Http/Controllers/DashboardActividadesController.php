<?php

namespace App\Http\Controllers;

use App\Models\Estudiantes;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardActividadesController extends Controller
{
    public function index(): Response
    {
        $hoy = Carbon::now();
        $mesesRevision = config('becas.meses_revision', [12, 1, 6, 7]);
        $enVentana = in_array($hoy->month, $mesesRevision);

        if (! $enVentana) {
            return Inertia::render('Dashboard/AlertasActividades', [
                'enVentana' => false,
                'alertas' => [],
                'cicloRevisado' => null,
            ]);
        }

        // Determina qué ciclo se está cerrando según el mes actual.
        // Jun/Jul revisan el ciclo 1 (ene-jun) del año actual.
        // Dic/Ene revisan el ciclo 2 (jul-dic): en enero, el ciclo es del año anterior.
        if (in_array($hoy->month, [6, 7])) {
            $cicloRevisado = "{$hoy->year}-1";
        } else {
            $anioCiclo = $hoy->month === 1 ? $hoy->year - 1 : $hoy->year;
            $cicloRevisado = "{$anioCiclo}-2";
        }

        $estudiantes = Estudiantes::with('carrera:id,nombre')
            ->where('estado', true)
            ->get();

        $alertas = $estudiantes
            ->map(function (Estudiantes $estudiante) use ($cicloRevisado) {
                $requeridas = $estudiante->horasRequeridas();
                $acumuladas = $estudiante->horasAcumuladas($cicloRevisado);

                return [
                    'id' => $estudiante->id,
                    'nombre_completo' => "{$estudiante->nombres} {$estudiante->apellidos}",
                    'carrera' => $estudiante->carrera?->nombre ?? '-',
                    'tipo_beca' => $estudiante->tipo_beca,
                    'horas_requeridas' => $requeridas,
                    'horas_acumuladas' => $acumuladas,
                    'horas_faltantes' => max($requeridas - $acumuladas, 0),
                ];
            })
            ->filter(fn ($item) => $item['horas_faltantes'] > 0)
            ->sortByDesc('horas_faltantes')
            ->values();

        return Inertia::render('Dashboard/AlertasActividades', [
            'enVentana' => true,
            'alertas' => $alertas,
            'cicloRevisado' => $cicloRevisado,
        ]);
    }
}
