<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('actividades', function (Blueprint $table) {
            // Distingue actividades del catálogo oficial vs. creadas "sobre la marcha"
            // cuando un estudiante registra algo que no estaba preestablecido.
            $table->boolean('es_personalizada')->default(false)->after('actividad');
        });
    }

    public function down(): void
    {
        Schema::table('actividades', function (Blueprint $table) {
            $table->dropColumn('es_personalizada');
        });
    }
};
