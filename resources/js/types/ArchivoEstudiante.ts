export interface ArchivoEstudiante {
    id: number;
    estudiante_id: number;
    mejor_nota: string | null;
    entrego_documento: boolean;
    fecha_entrega: string | null;
    ruta_ficha_notas: string | null;
    ruta_formulario_actualizado: string | null;
    ruta_horas_actividad: string | null;
    ruta_materias_inscritas: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
}
