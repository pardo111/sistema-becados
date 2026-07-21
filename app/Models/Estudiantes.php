<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Estudiantes extends Model
{
    use HasFactory;

    /**
     * Tabla asociada al modelo.
     *
     * @var string
     */
    protected $table = 'estudiantes';

    /**
     * Atributos asignables masivamente.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'nombres',
        'apellidos',
        'email',
        'telefono',
        'direccion',
        'fecha_nacimiento',
        'carrera_id',
        'tipo_beca',
        'ano_inicio_beca',
        'estado',
    ];

    /**
     * Casteo de los atributos a tipos nativos.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'fecha_nacimiento' => 'date',
            'ano_inicio_beca' => 'integer',
            'carrera_id' => 'integer',
            'estado' => 'boolean',
        ];
    }

    /**
     * Relación: Un estudiante pertenece a una carrera.
     */
    public function carrera(): BelongsTo
    {
        return $this->belongsTo(Carreras::class);
    }

    /**
     * Relación: Un estudiante tiene un registro de archivos/expediente.
     */
    public function archivo(): HasOne
    {
        return $this->hasOne(ArchivosEstudiante::class);
    }
}
