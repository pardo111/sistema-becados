import React, { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

interface PensumForm {
    ano_plan: string | number;
    estado: boolean;
}

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<PensumForm>({
        ano_plan: new Date().getFullYear(),
        estado: true,
    });

    const hasErrors = Object.keys(errors).length > 0;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(route('pensums.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Crear Pensum" />

            <div className="max-w-2xl mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-transparent dark:border-gray-700 p-6">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                        Nuevo Pensum
                    </h2>

                    {/* Alert de error estilo Bootstrap */}
                    {hasErrors && (
                        <div
                            className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 text-red-800 dark:text-red-300"
                            role="alert"
                        >
                            <div className="flex items-center gap-2 mb-1">
                                <svg
                                    className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <span className="font-semibold text-sm">
                                    Por favor, corrige los siguientes errores:
                                </span>
                            </div>
                            <ul className="list-disc list-inside text-xs space-y-1 ml-7">
                                {Object.values(errors).map((error, index) => (
                                    <li key={index}>{error}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">


                        {/* Año del Plan (YYYY) */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Año del Plan (YYYY)
                            </label>
                            <input
                                type="number"
                                min="1900"
                                max="2099"
                                maxLength={4}
                                placeholder="YYYY (ej. 2026)"
                                value={data.ano_plan}
                                onChange={(e) => {
                                    const val = e.target.value.slice(0, 4);
                                    setData('ano_plan', val);
                                }}
                                className={`mt-1 w-full rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500 ${errors.ano_plan
                                        ? 'border-red-500 dark:border-red-500'
                                        : 'border-gray-300 dark:border-gray-600'
                                    }`}
                            />
                            {errors.ano_plan && (
                                <p className="text-red-500 dark:text-red-400 text-xs mt-1">
                                    {errors.ano_plan}
                                </p>
                            )}
                        </div>

                        {/* Estado */}
                        <div className="flex items-center pt-2">
                            <input
                                type="checkbox"
                                id="estado"
                                checked={data.estado}
                                onChange={(e) => setData('estado', e.target.checked)}
                                className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-indigo-600 focus:ring-indigo-500"
                            />
                            <label
                                htmlFor="estado"
                                className="ml-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
                            >
                                Estado Activo
                            </label>
                        </div>

                        {/* Botones de acción */}
                        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <Link
                                href={route('pensums.index')}
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                            >
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-md disabled:opacity-50 transition"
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
