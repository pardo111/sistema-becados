import { Head } from '@inertiajs/react';
import { MdWarning, MdCheckCircle, MdCalendarToday } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

interface Alerta {
    id: number;
    nombre_completo: string;
    carrera: string;
    tipo_beca: string;
    horas_requeridas: number;
    horas_acumuladas: number;
    horas_faltantes: number;
}

interface Props {
    enVentana: boolean;
    alertas: Alerta[];
    cicloRevisado: string | null;
}

export default function AlertasActividades({ enVentana, alertas, cicloRevisado }: Props) {
    return (
        <AuthenticatedLayout>
            <Head title="Alertas de horas de servicio" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
                    <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                        Alertas de horas de servicio
                    </h1>

                    {!enVentana ? (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center">
                            <MdCalendarToday className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-600 dark:text-gray-300 font-medium">
                                No es temporada de revisión.
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Este panel solo muestra alertas durante diciembre-enero y junio-julio,
                                cuando se cierra cada ciclo de servicio.
                            </p>
                        </div>
                    ) : alertas.length === 0 ? (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center">
                            <MdCheckCircle className="h-10 w-10 text-green-400 mx-auto mb-3" />
                            <p className="text-gray-700 dark:text-gray-200 font-medium">
                                Todos los estudiantes cumplieron sus horas del ciclo {cicloRevisado}.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/50 rounded-lg p-4 flex items-center gap-3">
                                <MdWarning className="h-6 w-6 text-yellow-600 dark:text-yellow-400 shrink-0" />
                                <p className="text-sm text-yellow-800 dark:text-yellow-300">
                                    <strong>{alertas.length}</strong> estudiante(s) no han completado sus horas
                                    del ciclo <strong>{cicloRevisado}</strong>.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {alertas.map((a) => (
                                    <div
                                        key={a.id}
                                        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-red-100 dark:border-red-900/40 p-4"
                                    >
                                        <p className="font-semibold text-gray-900 dark:text-gray-100">
                                            {a.nombre_completo}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                                            {a.carrera} · Beca {a.tipo_beca}
                                        </p>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-300">
                                                {a.horas_acumuladas} / {a.horas_requeridas} h
                                            </span>
                                            <span className="font-semibold text-red-600 dark:text-red-400">
                                                Faltan {a.horas_faltantes}h
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
