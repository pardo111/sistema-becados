<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Carreras extends Model
{
    use HasFactory;

    /**
     * Tabla asociada al modelo.
     *
     * @var string
     */
    protected $table = 'carreras';

    /**
     * Atributos asignables masivamente.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'nombre',
        'facultad_id',
        'pensum_id',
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
            'estado' => 'boolean',
            'pensum_id' => 'integer',
        ];
    }

    /**
     * Relación: Una carrera pertenece a un pensum activo/vigente.
     */
    public function pensum(): BelongsTo
    {
        return $this->belongsTo(Pensum::class);
    }

    /**
     * Relación: Una carrera tiene muchos estudiantes inscritos.
     */
    public function estudiantes(): HasMany
    {
        return $this->hasMany(Estudiantes::class);
    }

    /**
     * Relación: Una carrera tiene muchas materias asociadas.
     */
    public function materias(): HasMany
    {
        return $this->hasMany(Materias::class);
    }
    public function facultad(): BelongsTo
    {
        return $this->belongsTo(Facultades::class, 'facultad_id');
    }
}
