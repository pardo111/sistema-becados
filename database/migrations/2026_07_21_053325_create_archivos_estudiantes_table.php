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
        Schema::create('archivos_estudiantes', function (Blueprint $table) {
            $table->id();

            $table->foreignId('estudiante_id')
                ->constrained('estudiantes')
                ->onDelete('cascade');

            // 3 dígitos en total y 1 decimal (permite valores de 0.0 a 10.0)
            $table->decimal('mejor_nota', 3, 1)->nullable();

            $table->boolean('entrego_documento')->default(false);
            $table->timestamp('fecha_entrega')->nullable();

            $table->string('ruta_ficha_notas')->nullable();
            $table->string('ruta_formulario_actualizado')->nullable();
            $table->string('ruta_horas_actividad')->nullable();
            $table->string('ruta_materias_inscritas')->nullable();

            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('archivos_estudiantes');
    }
};
