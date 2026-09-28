<?php

namespace Database\Seeders;

use App\Models\Actividad;
use Illuminate\Database\Seeder;

class ActividadSeeder extends Seeder
{
    public function run(): void
    {
        $actividades = [
            'Carnetización',
            'Protocolo institucional',
            'Apoyo en biblioteca',
            'Apoyo administrativo',
            'Jornada de limpieza',
            'Feria vocacional',
            'Apoyo en laboratorio',
            'Tutorías académicas',
        ];

        foreach ($actividades as $nombre) {
            Actividad::firstOrCreate(
                ['actividad' => $nombre],
                ['es_personalizada' => false, 'estado' => true]
            );
        }
    }
}
