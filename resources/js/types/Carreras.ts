import type { Facultad } from "@/types/Facultad";
import type { Pensum } from "@/types/Pensum";

export interface Carrera {
    id: number;
    nombre: string;
    facultad_id?: number;
    facultad?: Facultad | null;
    pensum?: Pensum
}
