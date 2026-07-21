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
        Schema::create('materias', function (Blueprint $table) {
            $table->id();
            $table->string('codigo', 15)->unique(); // Ej: 'PRG101', 'MAT201'
            $table->string('nombre', 100);
            $table->unsignedTinyInteger('creditos'); // Unidades de valor/créditos (ej: 3, 4, 5)

            // Relación con la tabla 'carreras'
            $table->foreignId('carrera_id')
                  ->constrained('carreras')
                  ->onDelete('cascade');

            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('materias');
    }
};
