<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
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

    public function actividadesRealizadas(): HasMany
    {
        return $this->hasMany(ActividadEstudiante::class, 'estudiante_id');
    }

    /**
     * Horas de servicio requeridas por ciclo, según su tipo de beca.
     */
    public function horasRequeridas(): int
    {
        return config("becas.horas_requeridas.{$this->tipo_beca}", 0);
    }

    /**
     * Horas acumuladas (con comprobante subido) en un ciclo específico.
     */
    public function horasAcumuladas(string $ciclo): int
    {
        return $this->actividadesRealizadas()
            ->where('ciclo', $ciclo)
            ->whereNotNull('comprobante_path')
            ->where('estado', true)
            ->sum('horas');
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
