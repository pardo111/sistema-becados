import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

interface Carrera {
    id: number;
    nombre: string;
}

interface CreateProps {
    carreras: Carrera[];
}

export default function Create({ carreras }: CreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        carrera_id: '',
        estado: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('materias.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Nueva Materia" />

            <div className="max-w-2xl mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-transparent dark:border-gray-700">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                        Registrar Materia
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Campo Nombre */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Nombre de Asignatura
                            </label>
                            <input
                                type="text"
                                value={data.nombre}
                                onChange={(e) => setData('nombre', e.target.value)}
                                className={`mt-1 w-full rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors ${
                                    errors.nombre
                                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400'
                                        : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-indigo-500'
                                }`}
                            />
                            {errors.nombre && (
                                <p className="text-red-500 dark:text-red-400 text-xs mt-1 font-medium">
                                    {errors.nombre}
                                </p>
                            )}
                        </div>

                        {/* Campo Carrera */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Carrera a la que Pertenece
                            </label>
                            <select
                                value={data.carrera_id}
                                onChange={(e) => setData('carrera_id', e.target.value)}
                                className={`mt-1 w-full rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors ${
                                    errors.carrera_id
                                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400'
                                        : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-indigo-500'
                                }`}
                            >
                                <option value="">-- Seleccionar Carrera --</option>
                                {carreras.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.nombre}
                                    </option>
                                ))}
                            </select>
                            {errors.carrera_id && (
                                <p className="text-red-500 dark:text-red-400 text-xs mt-1 font-medium">
                                    {errors.carrera_id}
                                </p>
                            )}
                        </div>

                        {/* Botones de acción */}
                        <div className="flex justify-end gap-3 mt-6">
                            <Link
                                href={route('materias.index')}
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:opacity-50 transition-colors"
                            >
                                {processing ? 'Guardando...' : 'Guardar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
