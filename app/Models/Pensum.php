<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pensum extends Model
{
    use HasFactory;

    /**
     * Nombre de la tabla asociada.
     *
     * @var string
     */
    protected $table = 'pensums';

    /**
     * Atributos asignables masivamente.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'ciclo',
        'ano_plan',
        'estado',
    ];

    /**
     * Casteo de atributos.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'ciclo' => 'integer',
            'ano_plan' => 'integer',
            'estado' => 'boolean',
        ];
    }

    /**
     * Relación: Un pensum puede estar asociado a muchas carreras.
     */
    public function carreras(): HasMany
    {
        return $this->hasMany(Carreras::class);
    }
}
