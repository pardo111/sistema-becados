export interface Actividad {
    id: number;
    actividad: string;
    es_personalizada: boolean;
    estado: boolean;
}

export type ComprobanteTipo = 'imagen' | 'pdf' | 'excel';

export interface ActividadEstudiante {
    id: number;
    actividad_id: number;
    estudiante_id: number;
    actividad?: Actividad;
    horas: number;
    fecha_realizo: string;
    comprobante_path: string | null;
    comprobante_tipo: ComprobanteTipo | null;
    ciclo: string;
    estado: boolean;
    created_at: string;
}
