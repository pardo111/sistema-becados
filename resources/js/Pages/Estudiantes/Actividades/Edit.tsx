import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';
import { MdArrowBack, MdSave, MdUploadFile, MdDescription } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import type { Actividad, ActividadEstudiante } from '@/types/Actividad';

interface Props {
    estudiante: { id: number; nombres: string; apellidos: string };
    registro: ActividadEstudiante;
    catalogo: Actividad[];
}

export default function Edit({ estudiante, registro, catalogo }: Props) {
    const [usarNueva, setUsarNueva] = useState(!registro.actividad || registro.actividad.es_personalizada);
    const [fileName, setFileName] = useState<string | null>(null);

    const { data, setData, put, processing, errors } = useForm({
        actividad_id: usarNueva ? '' : String(registro.actividad_id),
        nueva_actividad: usarNueva ? registro.actividad?.actividad ?? '' : '',
        horas: String(registro.horas),
        fecha_realizo: registro.fecha_realizo.slice(0, 10),
        comprobante: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('estudiantes.actividades.update', [estudiante.id, registro.id]), {
            forceFormData: true,
            onSuccess: () => toast.success('Actividad actualizada correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Editar actividad" />

            <div className="py-8">
                <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Link
                            href={route('estudiantes.actividades.index', estudiante.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                            <MdArrowBack className="h-5 w-5" />
                        </Link>
                        <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                            Editar actividad — {estudiante.nombres} {estudiante.apellidos}
                        </h1>
                    </div>

                    <form
                        onSubmit={submit}
                        className="space-y-5 rounded-xl bg-white dark:bg-gray-800 p-6 shadow-sm border border-gray-100 dark:border-gray-700"
                    >
                        {/* Toggle catálogo / nueva */}
                        <div className="flex gap-2 text-sm">
                            <button
                                type="button"
                                onClick={() => setUsarNueva(false)}
                                className={`px-3 py-1.5 rounded-md font-medium ${
                                    !usarNueva
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                                }`}
                            >
                                Del catálogo
                            </button>
                            <button
                                type="button"
                                onClick={() => setUsarNueva(true)}
                                className={`px-3 py-1.5 rounded-md font-medium ${
                                    usarNueva
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                                }`}
                            >
                                Actividad nueva
                            </button>
                        </div>

                        {!usarNueva ? (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Actividad
                                </label>
                                <select
                                    value={data.actividad_id}
                                    onChange={(e) => setData('actividad_id', e.target.value)}
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 shadow-sm"
                                >
                                    <option value="">-- Seleccionar --</option>
                                    {catalogo.map((a) => (
                                        <option key={a.id} value={a.id}>
                                            {a.actividad}
                                        </option>
                                    ))}
                                </select>
                                {errors.actividad_id && (
                                    <p className="text-xs text-red-500 mt-1">{errors.actividad_id}</p>
                                )}
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Nombre de la actividad
                                </label>
                                <input
                                    type="text"
                                    maxLength={30}
                                    value={data.nueva_actividad}
                                    onChange={(e) => setData('nueva_actividad', e.target.value)}
                                    placeholder="Ej. Apoyo en evento institucional"
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 shadow-sm"
                                />
                                {errors.nueva_actividad && (
                                    <p className="text-xs text-red-500 mt-1">{errors.nueva_actividad}</p>
                                )}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Horas
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    max={127}
                                    value={data.horas}
                                    onChange={(e) => setData('horas', e.target.value)}
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 shadow-sm"
                                />
                                {errors.horas && <p className="text-xs text-red-500 mt-1">{errors.horas}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Fecha realizada
                                </label>
                                <input
                                    type="date"
                                    max={new Date().toISOString().slice(0, 10)}
                                    value={data.fecha_realizo}
                                    onChange={(e) => setData('fecha_realizo', e.target.value)}
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 shadow-sm"
                                />
                                {errors.fecha_realizo && (
                                    <p className="text-xs text-red-500 mt-1">{errors.fecha_realizo}</p>
                                )}
                            </div>
                        </div>

                        {/* Comprobante actual (si existe) */}
                        {registro.comprobante_path && (
                            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700">
                                <div className="flex items-center gap-2">
                                    <MdDescription className="h-5 w-5 text-gray-400" />
                                    <span className="text-sm text-gray-600 dark:text-gray-300">
                                        Comprobante actual
                                    </span>
                                </div>
                                <a
                                    href={`/storage/${registro.comprobante_path}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                                >
                                    Ver archivo
                                </a>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                {registro.comprobante_path
                                    ? 'Reemplazar comprobante (opcional)'
                                    : 'Comprobante (imagen, PDF o Excel)'}
                            </label>
                            <label className="flex items-center gap-2 justify-center rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-4 cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors">
                                <MdUploadFile className="h-5 w-5 text-gray-400" />
                                <span className="text-sm text-gray-600 dark:text-gray-300">
                                    {fileName ?? 'Seleccionar archivo nuevo'}
                                </span>
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp,application/pdf,.xlsx,.xls"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0] ?? null;
                                        setData('comprobante', file);
                                        setFileName(file?.name ?? null);
                                    }}
                                />
                            </label>
                            {errors.comprobante && (
                                <p className="text-xs text-red-500 mt-1">{errors.comprobante}</p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <Link
                                href={route('estudiantes.actividades.index', estudiante.id)}
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-50"
                            >
                                <MdSave className="h-5 w-5" />
                                Actualizar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
