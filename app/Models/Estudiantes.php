<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Estudiantes extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'estudiantes';

    protected $fillable = [
        'nombres',
        'apellidos',
        'email',
        'telefono',
        'direccion',
        'fecha_nacimiento',
        'carrera_id',
        'foto_perfil',
        'tipo_beca',
        'ano_inicio_beca',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'fecha_nacimiento' => 'date',
            'ano_inicio_beca' => 'integer',
            'carrera_id' => 'integer',
            'estado' => 'boolean',
            'deleted_at' => 'datetime',
        ];
    }

    public function carrera(): BelongsTo
    {
        return $this->belongsTo(Carreras::class);
    }

    public function archivo(): HasOne
    {
        return $this->hasOne(ArchivoEstudiante::class, 'estudiante_id');
    }
}
