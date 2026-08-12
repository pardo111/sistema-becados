<?php

namespace Database\Seeders;

use App\Models\Carreras;
use App\Models\Estudiantes;
use Illuminate\Database\Seeder;

class EstudiantesSeeder extends Seeder
{
    /**
     * Ejecuta el seeder.
     */
    public function run(): void
    {
        // Verifica que existan carreras antes de crear estudiantes,
        // ya que carrera_id es una FK obligatoria (onDelete cascade).
        if (Carreras::count() === 0) {
            $this->command->warn('No hay carreras registradas. Creando carreras de ejemplo...');

            Carreras::factory()->count(5)->create();
        }

        Estudiantes::factory()
            ->count(20)
            ->create();

        $this->command->info('Se crearon 20 estudiantes correctamente.');
    }
}
