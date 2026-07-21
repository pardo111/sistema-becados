<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('estudiantes', function (Blueprint $table) {
            $table->id();
            $table->string('nombres', 30);
            $table->string('apellidos', 30);
            $table->string('email')->unique();
            $table->string('telefono', 15)->nullable();
            $table->text('direccion')->nullable();
            $table->date('fecha_nacimiento');


            // Clave foránea hacia la tabla 'carreras'
            $table->foreignId('carrera_id')
                  ->constrained('carreras')
                  ->onDelete('cascade');

            // Columna Enum para el tipo de beca
            $table->enum('tipo_beca', [
                'media',
                'gobierno',
                'total',
                'otra institucion'
            ]);

            $table->year('ano_inicio_beca');
            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('estudiantes');
    }
};
