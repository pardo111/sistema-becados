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
        Schema::create('carreras', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100)->unique();

            // Columna Enum para la facultad
            $table->enum('facultad', [
                'ingenieria',
                'medicina',
                'derecho',
                'ciencias_economicas',
                'humanidades',
                'arquitectura'
            ]);

            // Clave foránea hacia la tabla 'pensums'
            $table->foreignId('pensum_id')
                  ->nullable()
                  ->constrained('pensums')
                  ->nullOnDelete();

            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carreras');
    }
};
