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
        Schema::create('pensums', function (Blueprint $table) {
            $table->id();

            // Organización académica
            $table->unsignedTinyInteger('ciclo'); // Ej: 1, 2, 3... (o semestre/trimestre)
            $table->year('ano_plan'); // Año de vigencia del plan de estudios (ej: 2024, 2026)

            // Control de correlatividades o prerrequisitos opcional (autorreferencial)


            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pensums');
    }
};
