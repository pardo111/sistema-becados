export interface ActividadDetectada {
    descripcion: string;
    horas: number;
    fecha: string | null;
}

export interface ResultadoAnalisisHoras {
    nombre_estudiante: string | null;
    total_horas: number | null;
    actividades: ActividadDetectada[];
    confianza: 'alta' | 'media' | 'baja';
}
