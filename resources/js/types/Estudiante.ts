export interface Carrera {
    id: number;
    nombre: string;
}

export type TipoBeca = 'media' | 'gobierno' | 'total' | 'otra institucion';


export interface Estudiante {
    id: number;
    nombres: string;
    apellidos: string;
    email: string;
    telefono: string | null;
    direccion: string | null;
    fecha_nacimiento: string;
    carrera_id: number;
    carrera?: Carrera;
    tipo_beca: TipoBeca;
    ano_inicio_beca: number;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}
