<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Materias extends Model
{
    use HasFactory;

    /**
     * Tabla asociada al modelo.
     *
     * @var string
     */
    protected $table = 'materias';

    /**
     * Atributos asignables masivamente.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'codigo',
        'nombre',
        'creditos',
        'carrera_id',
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
            'creditos' => 'integer',
            'carrera_id' => 'integer',
            'estado' => 'boolean',
        ];
    }

    /**
     * Relación: Una materia pertenece a una carrera.
     */
    public function carrera(): BelongsTo
    {
        return $this->belongsTo(Carreras::class);
    }

    /**
     * Relación: Una materia puede estar registrada en uno o varios pensums.
     */
    public function pensums(): HasMany
    {
        return $this->hasMany(Pensum::class);
    }
}
