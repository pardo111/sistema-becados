import { Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { MdSave } from 'react-icons/md';
import { InertiaFormProps } from '@inertiajs/react';
import type { MateriaFormData } from '@/types/MateriaFormData';

interface Carrera {
    id: number;
    nombre: string;
}

interface Props {
    data: MateriaFormData;
    setData: InertiaFormProps<MateriaFormData>['setData'];
    errors: Partial<Record<keyof MateriaFormData, string>>;
    processing: boolean;
    carreras: Carrera[];
    onSubmit: FormEventHandler;
    submitLabel: string;
}

const inputClass = (hasError: boolean) =>
    `mt-1 w-full rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors ${
        hasError
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400'
            : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-indigo-500'
    }`;

const errorClass = 'text-red-500 dark:text-red-400 text-xs mt-1 font-medium';

export default function MateriaForm({
    data,
    setData,
    errors,
    processing,
    carreras,
    onSubmit,
    submitLabel,
}: Props) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            {/* Campo Nombre */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Nombre de Asignatura
                </label>
                <input
                    type="text"
                    value={data.nombre}
                    onChange={(e) => setData('nombre', e.target.value)}
                    className={inputClass(!!errors.nombre)}
                />
                {errors.nombre && <p className={errorClass}>{errors.nombre}</p>}
            </div>

            {/* Campo Carrera */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Carrera a la que Pertenece
                </label>
                <select
                    value={data.carrera_id}
                    onChange={(e) => setData('carrera_id', e.target.value)}
                    className={inputClass(!!errors.carrera_id)}
                >
                    <option value="">-- Seleccionar Carrera --</option>
                    {carreras.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.nombre}
                        </option>
                    ))}
                </select>
                {errors.carrera_id && <p className={errorClass}>{errors.carrera_id}</p>}
            </div>

            {/* Estado */}
            <div className="flex items-center gap-2 pt-2">
                <input
                    type="checkbox"
                    id="estado"
                    checked={data.estado}
                    onChange={(e) => setData('estado', e.target.checked)}
                    className="rounded border-gray-300 dark:border-gray-600 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="estado" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Materia activa
                </label>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row sm:justify-end gap-3 mt-6">
                <Link
                    href={route('materias.index')}
                    className="px-4 py-2 text-center border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                    Cancelar
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:opacity-50 transition-colors"
                >
                    <MdSave className="h-5 w-5" />
                    {processing ? 'Guardando...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
