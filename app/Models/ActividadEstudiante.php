<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActividadEstudiante extends Model
{
    protected $table = 'actividad_estudiante';

    protected $fillable = [
        'actividad_id',
        'estudiante_id',
        'horas',
        'fecha_realizo',
        'comprobante_path',
        'comprobante_tipo',
        'ciclo',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'fecha_realizo' => 'date',
            'horas' => 'integer',
            'estado' => 'boolean',
        ];
    }

    public function actividad(): BelongsTo
    {
        return $this->belongsTo(Actividad::class, 'actividad_id');
    }

    public function estudiante(): BelongsTo
    {
        return $this->belongsTo(Estudiantes::class, 'estudiante_id');
    }

    /**
     * Calcula el ciclo académico ("YYYY-1" o "YYYY-2") a partir de una fecha.
     * Ciclo 1: enero-junio. Ciclo 2: julio-diciembre.
     */
    public static function calcularCiclo(\DateTimeInterface $fecha): string
    {
        $mes = (int) $fecha->format('n');
        $anio = (int) $fecha->format('Y');

        return $mes <= 6 ? "{$anio}-1" : "{$anio}-2";
    }
}
