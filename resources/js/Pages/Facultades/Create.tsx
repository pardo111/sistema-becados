import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        facultad: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('facultades.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Crear Facultad" />

            <div className="max-w-3xl mx-auto p-6 space-y-6">
                {/* Encabezado */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Crear Nueva Facultad
                    </h1>
                    <Link
                        href={route('facultades.index')}
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition"
                    >
                        &larr; Volver a Facultades
                    </Link>
                </div>

                {/* Formulario */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700 p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Campo Nombre de Facultad */}
                        <div>
                            <label
                                htmlFor="facultad"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Nombre de la Facultad
                            </label>
                            <input
                                id="facultad"
                                type="text"
                                value={data.facultad}
                                onChange={(e) => setData('facultad', e.target.value)}
                                placeholder="Ej. Ingeniería y Arquitectura"
                                className={`w-full px-4 py-2 border rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 transition ${
                                    errors.facultad
                                        ? 'border-red-500 focus:ring-red-500'
                                        : 'border-gray-300 dark:border-gray-600 focus:ring-indigo-500'
                                }`}
                                autoFocus
                            />
                            {errors.facultad && (
                                <p className="mt-1 text-xs text-red-500 font-medium">
                                    {errors.facultad}
                                </p>
                            )}
                        </div>

                        {/* Botones de Acción */}
                        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <Link
                                href={route('facultades.index')}
                                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition"
                            >
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Guardando...' : 'Guardar Facultad'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}