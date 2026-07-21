<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArchivoEstudiante extends Model
{
    use HasFactory;

    protected $table = 'archivos_estudiantes';

    protected $fillable = [
        'estudiante_id',
        'mejor_nota',
        'entrego_documento',
        'fecha_entrega',
        'ruta_ficha_notas',
        'ruta_formulario_actualizado',
        'ruta_horas_actividad',
        'ruta_materias_inscritas',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'estudiante_id' => 'integer',
            'mejor_nota' => 'float',
            'entrego_documento' => 'boolean',
            'fecha_entrega' => 'datetime',
            'estado' => 'boolean',
        ];
    }

    /**
     * Relación: El expediente pertenece a un estudiante.
     */
    public function estudiante(): BelongsTo
    {
        return $this->belongsTo(Estudiantes::class);
    }
}
