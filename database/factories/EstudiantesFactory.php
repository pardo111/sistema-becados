<?php

namespace Database\Factories;

use App\Models\Carreras;
use App\Models\Estudiantes;
use Illuminate\Database\Eloquent\Factories\Factory;

class EstudiantesFactory extends Factory
{
    /**
     * El modelo correspondiente a la fábrica.
     *
     * @var string
     */
    protected $model = Estudiantes::class;

    /**
     * Define el estado por defecto del modelo.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nombres' => $this->faker->firstName(),
            'apellidos' => $this->faker->lastName() . ' ' . $this->faker->lastName(),
            'email' => $this->faker->unique()->safeEmail(),
            'telefono' => $this->faker->numerify('7###-####'),
            'direccion' => $this->faker->address(),
            'fecha_nacimiento' => $this->faker->dateTimeBetween('-30 years', '-17 years')->format('Y-m-d'),
            'carrera_id' => Carreras::inRandomOrder()->value('id') ?? Carreras::factory(),
            'tipo_beca' => $this->faker->randomElement([
                'media',
                'gobierno',
                'total',
                'otra institucion',
            ]),
            'ano_inicio_beca' => $this->faker->numberBetween(2020, now()->year),
            'estado' => $this->faker->boolean(85), // 85% de probabilidad de estar activo
        ];
    }

    /**
     * Estado: estudiante inactivo.
     */
    public function inactivo(): static
    {
        return $this->state(fn (array $attributes) => [
            'estado' => false,
        ]);
    }

    /**
     * Estado: beca total.
     */
    public function becaTotal(): static
    {
        return $this->state(fn (array $attributes) => [
            'tipo_beca' => 'total',
        ]);
    }
}
