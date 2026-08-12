import { Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { MdSave } from 'react-icons/md';
import { InertiaFormProps } from '@inertiajs/react';
import { onlyLettersInputHandler } from '@/lib/validators';
import type { FacultadFormData } from '@/types/FacultadFormData';

interface Props {
    data: FacultadFormData;
    setData: InertiaFormProps<FacultadFormData>['setData'];
    errors: Partial<Record<keyof FacultadFormData, string>>;
    processing: boolean;
    onSubmit: FormEventHandler;
    submitLabel: string;
}

export default function FacultadForm({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    submitLabel,
}: Props) {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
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
                    onChange={(e) => setData('facultad', onlyLettersInputHandler(e.target.value))}
                    placeholder="Ej. Ingeniería y Arquitectura"
                    maxLength={100}
                    className={`w-full px-4 py-2 border rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 transition ${
                        errors.facultad
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-gray-600 focus:ring-indigo-500'
                    }`}
                    autoFocus
                />
                {errors.facultad && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.facultad}</p>
                )}
            </div>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row sm:justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                <Link
                    href={route('facultades.index')}
                    className="px-4 py-2 text-sm font-medium text-center text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition"
                >
                    Cancelar
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <MdSave className="h-5 w-5" />
                    {processing ? 'Guardando...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
