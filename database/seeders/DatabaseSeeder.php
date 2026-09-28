<?php

namespace Database\Seeders;

use App\Models\Carreras;
use App\Models\Facultades;
use App\Models\Materias;
use App\Models\Pensum;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();
        $this->call([ActividadSeeder::class]);
        User::factory()->create([
            'name' => 'Ricardo Pav',
            'email' => 'pardovelcari111@gmail.com',
            'password' => '123456',
        ]);
        User::factory()->create([
            'name' => 'Ricardo Pav',
            'email' => 'a.estudiante@ucad.edu.sv',
            'password' => 'Qwe123#@!',
        ]);
        $this->command->info('Se crearon los usuarios.');

        $facultades = [
            ['facultad' => 'Ingeniería y Arquitectura', 'estado' => true],
            ['facultad' => 'Ciencias Económicas', 'estado' => true],
            ['facultad' => 'Ciencias de la Salud', 'estado' => true],
            ['facultad' => 'Jurisprudencia y Ciencias Sociales', 'estado' => true],
            ['facultad' => 'Humanidades y Educación', 'estado' => true],
        ];

        foreach ($facultades as $facultad) {
            Facultades::create($facultad);
        }

        // Pensums: un plan de estudios por año/carrera.
        // Se crean primero para poder asignar su ID a cada carrera.
        $pensums = [
            ['ano_plan' => 2020, 'estado' => true], // 1: Ing. Sistemas Computacionales
            ['ano_plan' => 2019, 'estado' => true], // 2: Ing. Industrial
            ['ano_plan' => 2021, 'estado' => true], // 3: Administración de Empresas
            ['ano_plan' => 2018, 'estado' => true], // 4: Contaduría Pública
            ['ano_plan' => 2022, 'estado' => true], // 5: Medicina
            ['ano_plan' => 2020, 'estado' => true], // 6: Enfermería
            ['ano_plan' => 2017, 'estado' => true], // 7: Ciencias Jurídicas
            ['ano_plan' => 2019, 'estado' => true], // 8: Relaciones Internacionales
            ['ano_plan' => 2021, 'estado' => true], // 9: Ciencias de la Educación
            ['ano_plan' => 2016, 'estado' => false], // 10: Idioma Inglés (plan antiguo, inactivo)
        ];

        $pensumIds = [];
        foreach ($pensums as $pensum) {
            $pensumIds[] = Pensum::create($pensum)->id;
        }

        $carreras = [
            // Ingeniería y Arquitectura (facultad_id: 1)
            ['nombre' => 'Ingeniería en Sistemas Computacionales', 'facultad_id' => 1, 'pensum_id' => $pensumIds[0], 'estado' => true],
            ['nombre' => 'Ingeniería Industrial', 'facultad_id' => 1, 'pensum_id' => $pensumIds[1], 'estado' => true],

            // Ciencias Económicas (facultad_id: 2)
            ['nombre' => 'Licenciatura en Administración de Empresas', 'facultad_id' => 2, 'pensum_id' => $pensumIds[2], 'estado' => true],
            ['nombre' => 'Licenciatura en Contaduría Pública', 'facultad_id' => 2, 'pensum_id' => $pensumIds[3], 'estado' => true],

            // Ciencias de la Salud (facultad_id: 3)
            ['nombre' => 'Doctorado en Medicina', 'facultad_id' => 3, 'pensum_id' => $pensumIds[4], 'estado' => true],
            ['nombre' => 'Licenciatura en Enfermería', 'facultad_id' => 3, 'pensum_id' => $pensumIds[5], 'estado' => true],

            // Jurisprudencia y Ciencias Sociales (facultad_id: 4)
            ['nombre' => 'Licenciatura en Ciencias Jurídicas', 'facultad_id' => 4, 'pensum_id' => $pensumIds[6], 'estado' => true],
            ['nombre' => 'Licenciatura en Relaciones Internacionales', 'facultad_id' => 4, 'pensum_id' => $pensumIds[7], 'estado' => true],

            // Humanidades y Educación (facultad_id: 5)
            ['nombre' => 'Licenciatura en Ciencias de la Educación', 'facultad_id' => 5, 'pensum_id' => $pensumIds[8], 'estado' => true],
            ['nombre' => 'Licenciatura en Idioma Inglés', 'facultad_id' => 5, 'pensum_id' => $pensumIds[9], 'estado' => true],
        ];

        foreach ($carreras as $carrera) {
            Carreras::create($carrera);
        }

        $materias = [
            // Ingeniería en Sistemas (carrera_id: 1)
            ['nombre' => 'Programación Web I', 'carrera_id' => 1, 'estado' => true],
            ['nombre' => 'Bases de Datos Relacionales', 'carrera_id' => 1, 'estado' => true],

            // Ingeniería Industrial (carrera_id: 2)
            ['nombre' => 'Control de Calidad', 'carrera_id' => 2, 'estado' => true],
            ['nombre' => 'Investigación de Operaciones', 'carrera_id' => 2, 'estado' => true],

            // Administración de Empresas (carrera_id: 3)
            ['nombre' => 'Administración Estratégica', 'carrera_id' => 3, 'estado' => true],
            ['nombre' => 'Marketing Operativo', 'carrera_id' => 3, 'estado' => true],

            // Contaduría Pública (carrera_id: 4)
            ['nombre' => 'Contabilidad Financiera I', 'carrera_id' => 4, 'estado' => true],
            ['nombre' => 'Auditoría de Sistemas', 'carrera_id' => 4, 'estado' => true],

            // Medicina (carrera_id: 5)
            ['nombre' => 'Anatomía Humana I', 'carrera_id' => 5, 'estado' => true],
            ['nombre' => 'Fisiología Médica', 'carrera_id' => 5, 'estado' => true],

            // Enfermería (carrera_id: 6)
            ['nombre' => 'Enfermería Comunitaria', 'carrera_id' => 6, 'estado' => true],
            ['nombre' => 'Farmacología Básica', 'carrera_id' => 6, 'estado' => true],

            // Ciencias Jurídicas (carrera_id: 7)
            ['nombre' => 'Derecho Constitucional', 'carrera_id' => 7, 'estado' => true],
            ['nombre' => 'Derecho Penal I', 'carrera_id' => 7, 'estado' => true],

            // Relaciones Internacionales (carrera_id: 8)
            ['nombre' => 'Derecho Internacional Público', 'carrera_id' => 8, 'estado' => true],
            ['nombre' => 'Geopolítica y Comercio', 'carrera_id' => 8, 'estado' => true],

            // Ciencias de la Educación (carrera_id: 9)
            ['nombre' => 'Didáctica General', 'carrera_id' => 9, 'estado' => true],
            ['nombre' => 'Psicología del Aprendizaje', 'carrera_id' => 9, 'estado' => true],

            // Idioma Inglés (carrera_id: 10)
            ['nombre' => 'Gramática Avanzada del Inglés', 'carrera_id' => 10, 'estado' => true],
            ['nombre' => 'Fonética y Fonología', 'carrera_id' => 10, 'estado' => true],
        ];

        foreach ($materias as $materia) {
            Materias::create($materia);
        }
    }
}
