import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import type { Pensum } from '@/types/Pensum';

// Definición del tipo para Facultad
interface FacultadItem {
    id: number;
    facultad: string;
}

interface CreateProps {
    pensums: Pensum[];
    facultades: FacultadItem[];
}

export default function Create({ pensums, facultades = [] }: CreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        facultad_id: '', // ✅ Ahora guardamos el ID seleccionado
        pensum_id: '',
        estado: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('carreras.store'));
    };

    return (
        <AuthenticatedLayout>
            <div className="max-w-2xl mx-auto p-6">
                <Head title="Nueva Carrera" />

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-transparent dark:border-gray-700">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                        Registrar Carrera
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Nombre de la Carrera */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Nombre de la Carrera
                            </label>
                            <input
                                type="text"
                                value={data.nombre}
                                onChange={(e) => setData('nombre', e.target.value)}
                                className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.nombre && (
                                <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.nombre}</p>
                            )}
                        </div>

                        {/* Select Facultad */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Facultad
                            </label>
                            <select
                                value={data.facultad_id}
                                onChange={(e) => setData('facultad_id', e.target.value)}
                                className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="">-- Seleccionar Facultad --</option>
                                {facultades.map((f) => (
                                    // ✅ value = ID de la facultad | Texto = Nombre de la facultad
                                    <option key={f.id} value={f.id}>
                                        {f.facultad}
                                    </option>
                                ))}
                            </select>
                            {errors.facultad_id && (
                                <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.facultad_id}</p>
                            )}
                        </div>

                        {/* Select Pensum */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Pensum Asignado
                            </label>
                            <select
                                value={data.pensum_id}
                                onChange={(e) => setData('pensum_id', e.target.value)}
                                className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="">-- Seleccionar Pensum --</option>
                                {pensums.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        Ciclo {p.ciclo} ({p.ano_plan})
                                    </option>
                                ))}
                            </select>
                            {errors.pensum_id && (
                                <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.pensum_id}</p>
                            )}
                        </div>

                        {/* Botones de acción */}
                        <div className="flex justify-end gap-3 mt-6">
                            <Link
                                href={route('carreras.index')}
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                            >
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:opacity-50 transition"
                            >
                                Guardar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}