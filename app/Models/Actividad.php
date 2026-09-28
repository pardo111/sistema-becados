<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Actividad extends Model
{
    protected $table = 'actividades';

    protected $fillable = ['actividad', 'es_personalizada', 'estado'];

    protected function casts(): array
    {
        return [
            'es_personalizada' => 'boolean',
            'estado' => 'boolean',
        ];
    }

    public function registros(): HasMany
    {
        return $this->hasMany(ActividadEstudiante::class, 'actividad_id');
    }
}
