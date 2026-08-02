<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Facultades extends Model
{
    protected $fillable = [
        "estado",
        "facultad"
    ];

    protected $visible = [
        "id",
        "estado",
        "facultad"
    ];

    public function carrera()
    {
        return $this->hasMany(Carreras::class);
    }
}
