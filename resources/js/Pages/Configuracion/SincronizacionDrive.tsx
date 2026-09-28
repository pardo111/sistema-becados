import { Head, Link } from '@inertiajs/react';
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
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import type { EstadoSincronizacion } from '@/types/DriveSync';

interface Props {
    estado: EstadoSincronizacion;
}

export default function SincronizacionDrive({ estado: estadoInicial }: Props) {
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
        <AuthenticatedLayout>
            <Head title="Sincronización con Google Drive" />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
                    <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                        Sincronización con Google Drive
                    </h1>

                    {!estado.vinculado ? (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center">
                            <MdLink className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-700 dark:text-gray-200 font-medium mb-4">
                                Aún no has vinculado tu cuenta de Google.
                            </p>
                            <Link
                                href={route('google.redirect')}
                                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                            >
                                <MdLink className="h-5 w-5" />
                                Vincular cuenta de Google
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Estado actual */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                        Estado actual
                                    </h3>
                                    <button
                                        onClick={refrescarEstado}
                                        disabled={verificando}
                                        className="text-xs text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline disabled:opacity-50"
                                    >
                                        <MdRefresh className={`h-4 w-4 ${verificando ? 'animate-spin' : ''}`} />
                                        Verificar ahora
                                    </button>
                                </div>

                                {!estado.respaldo_existe ? (
                                    <div className="flex items-center gap-2 text-sm text-yellow-700 dark:text-yellow-400">
                                        <MdWarning className="h-5 w-5" />
                                        Todavía no se ha subido ningún respaldo a Drive.
                                    </div>
                                ) : estado.al_dia ? (
                                    <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
                                        <MdCheckCircle className="h-5 w-5" />
                                        Tu base de datos local coincide con la de Drive.
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 text-sm text-yellow-700 dark:text-yellow-400">
                                        <MdWarning className="h-5 w-5" />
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
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button
                                    onClick={subirBackup}
                                    disabled={subiendo}
                                    className="flex flex-col items-center gap-2 p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors disabled:opacity-50"
                                >
                                    <MdCloudUpload className="h-8 w-8 text-indigo-500" />
                                    <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                                        {subiendo ? 'Subiendo...' : 'Respaldar local → Drive'}
                                    </span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                        Sube tu base de datos actual a Drive, sobreescribiendo el respaldo anterior.
                                    </span>
                                </button>

                                <button
                                    onClick={descargarYReemplazar}
                                    disabled={descargando || !estado.respaldo_existe}
                                    className="flex flex-col items-center gap-2 p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-600 transition-colors disabled:opacity-50"
                                >
                                    <MdCloudDownload className="h-8 w-8 text-red-500" />
                                    <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                                        {descargando ? 'Descargando...' : 'Reemplazar local ← Drive'}
                                    </span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                        Descarga la versión de Drive y reemplaza tu base local (con respaldo automático).
                                    </span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
