import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
    MdCloudUpload,
    MdCloudDownload,
    MdCheckCircle,
    MdWarning,
    MdLink,
    MdRefresh,
} from 'react-icons/md';
import type { EstadoSincronizacion } from '@/types/DriveSync';

interface Props {
    estadoDrive: EstadoSincronizacion;
    className?: string;
}

export default function DriveSyncSection({ estadoDrive: estadoInicial, className = '' }: Props) {
    const [estado, setEstado] = useState(estadoInicial);
    const [subiendo, setSubiendo] = useState(false);
    const [descargando, setDescargando] = useState(false);
    const [verificando, setVerificando] = useState(false);

    const csrfToken = () =>
        document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';

    const refrescarEstado = async () => {
        setVerificando(true);
        try {
            const res = await fetch(route('drive.estado'));
            const data = await res.json();
            setEstado(data);
        } catch {
            toast.error('No se pudo verificar el estado de sincronización.');
        } finally {
            setVerificando(false);
        }
    };

    const subirBackup = async () => {
        setSubiendo(true);
        try {
            const res = await fetch(route('drive.subir'), {
                method: 'POST',
                headers: { 'X-CSRF-TOKEN': csrfToken() },
            });
            const data = await res.json();
            if (data.success) {
                toast.success(data.message);
                await refrescarEstado();
            } else {
                toast.error(data.message);
            }
        } catch {
            toast.error('Error de conexión al subir el respaldo.');
        } finally {
            setSubiendo(false);
        }
    };

    const descargarYReemplazar = async () => {
        const confirmado = confirm(
            '⚠️ Esto reemplazará tu base de datos local con la versión de Google Drive. Se creará un respaldo automático antes de hacerlo. ¿Continuar?'
        );
        if (!confirmado) return;

        setDescargando(true);
        try {
            const res = await fetch(route('drive.descargar'), {
                method: 'POST',
                headers: { 'X-CSRF-TOKEN': csrfToken() },
            });
            const data = await res.json();
            if (data.success) {
                toast.success(data.message);
                await refrescarEstado();
            } else {
                toast.error(data.message);
            }
        } catch {
            toast.error('Error de conexión al descargar el respaldo.');
        } finally {
            setDescargando(false);
        }
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    Sincronización con Google Drive
                </h2>

                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Respalda tu base de datos en Google Drive o restaura una versión sincronizada previamente.
                </p>
            </header>

            <div className="mt-6">
                {!estado.vinculado ? (
                    <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-center">
                        <MdLink className="h-8 w-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                            Aún no has vinculado tu cuenta de Google para sincronizar.
                        </p>
                        <a
                            href={route('google.redirect')}
                            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors"
                        >
                            <MdLink className="h-4 w-4" />
                            Vincular cuenta de Google
                        </a>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {/* Estado actual */}
                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Estado actual
                                </span>
                                <button
                                    onClick={refrescarEstado}
                                    disabled={verificando}
                                    className="text-xs text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline disabled:opacity-50"
                                >
                                    <MdRefresh className={`h-3.5 w-3.5 ${verificando ? 'animate-spin' : ''}`} />
                                    Verificar ahora
                                </button>
                            </div>

                            {!estado.respaldo_existe ? (
                                <div className="flex items-center gap-2 text-sm text-yellow-700 dark:text-yellow-400">
                                    <MdWarning className="h-4 w-4 shrink-0" />
                                    Todavía no se ha subido ningún respaldo a Drive.
                                </div>
                            ) : estado.al_dia ? (
                                <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
                                    <MdCheckCircle className="h-4 w-4 shrink-0" />
                                    Tu base de datos local coincide con la de Drive.
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 text-sm text-yellow-700 dark:text-yellow-400">
                                    <MdWarning className="h-4 w-4 shrink-0" />
                                    Hay diferencias entre tu base local y la de Drive.
                                </div>
                            )}

                            {estado.ultima_sincronizacion && (
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                    Última sincronización:{' '}
                                    {new Date(estado.ultima_sincronizacion).toLocaleString('es-ES')}
                                </p>
                            )}
                        </div>

                        {/* Acciones */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button
                                onClick={subirBackup}
                                disabled={subiendo}
                                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors disabled:opacity-50"
                            >
                                <MdCloudUpload className="h-4 w-4 text-indigo-500" />
                                {subiendo ? 'Subiendo...' : 'Respaldar en Drive'}
                            </button>

                            <button
                                onClick={descargarYReemplazar}
                                disabled={descargando || !estado.respaldo_existe}
                                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-red-300 dark:hover:border-red-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors disabled:opacity-50"
                            >
                                <MdCloudDownload className="h-4 w-4 text-red-500" />
                                {descargando ? 'Descargando...' : 'Restaurar desde Drive'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section >
    );
}
