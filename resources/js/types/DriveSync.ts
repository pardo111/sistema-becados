export interface EstadoSincronizacion {
    vinculado: boolean;
    respaldo_existe: boolean;
    al_dia: boolean;
    ultima_sincronizacion: string | null;
    modificado_remoto?: string | null;
}
