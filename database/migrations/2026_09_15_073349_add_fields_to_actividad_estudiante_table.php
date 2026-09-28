<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('actividad_estudiante', function (Blueprint $table) {
            $table->string('comprobante_path')->nullable()->after('fecha_realizo');
            $table->enum('comprobante_tipo', ['imagen', 'pdf', 'excel'])->nullable()->after('comprobante_path');

            // Ciclo académico calculado al guardar (ej. "2026-1", "2026-2"),
            // permite agrupar/filtrar horas por semestre sin recalcular fechas cada vez.
            $table->string('ciclo', 10)->nullable()->after('comprobante_tipo')->index();
        });
    }

    public function down(): void
    {
        Schema::table('actividad_estudiante', function (Blueprint $table) {
            $table->dropColumn(['comprobante_path', 'comprobante_tipo', 'ciclo']);
        });
    }
};
