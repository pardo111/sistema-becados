import type {Carrera} from "@/types/Carreras";

export interface Materia {
    id: number;
    nombre: string;
    carrera?: Carrera;
}