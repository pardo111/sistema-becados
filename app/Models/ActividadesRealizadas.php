<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActividadEstudiante extends Model
{
    use HasFactory;

    /**
     * Tabla asociada al modelo.
     *
     * @var string
     */
    protected $table = 'actividad_estudiante';

    /**
     * Atributos asignables masivamente.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'actividad_id',
        'estudiante_id',
        'horas',
        'fecha_realizo',
        'estado',
    ];

    /**
     * Casteo de atributos a tipos nativos.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'actividad_id' => 'integer',
            'estudiante_id' => 'integer',
            'horas' => 'integer',
            'fecha_realizo' => 'date',
            'estado' => 'boolean',
        ];
    }

    /**
     * Relación: La actividad realizada pertenece a una Actividad.
     */
    public function actividad(): BelongsTo
    {
        return $this->belongsTo(Actividad::class);
    }

    /**
     * Relación: El registro pertenece a un Estudiante.
     */
    public function estudiante(): BelongsTo
    {
        return $this->belongsTo(Estudiantes::class);
    }
}
