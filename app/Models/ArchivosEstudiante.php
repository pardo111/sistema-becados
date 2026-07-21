<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArchivosEstudiante extends Model
{
    use HasFactory;

    /**
     * La tabla asociada al modelo.
     *
     * @var string
     */
    protected $table = 'archivos_estudiantes';

    /**
     * Los atributos que se pueden asignar masivamente.
     *
     * @var array<int, string>
     */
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

    /**
     * Los atributos que deben ser casteeados a tipos nativos.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'mejor_nota' => 'float',
            'entrego_documento' => 'boolean',
            'fecha_entrega' => 'datetime',
            'estado' => 'boolean',
        ];
    }

    /**
     * Relación: Un registro de archivos pertenece a un estudiante.
     */
    public function estudiante(): BelongsTo
    {
        return $this->belongsTo(Estudiantes::class);
    }
}
