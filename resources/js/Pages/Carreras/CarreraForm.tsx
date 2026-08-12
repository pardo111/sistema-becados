import { Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { MdSave } from 'react-icons/md';
import { InertiaFormProps } from '@inertiajs/react';
import type { Pensum } from '@/types/Pensum';
import type { CarreraFormData } from '@/types/CarreraFormData';

interface FacultadItem {
    id: number;
    facultad: string;
}

interface Props {
    data: CarreraFormData;
    setData: InertiaFormProps<CarreraFormData>['setData'];
    errors: Partial<Record<keyof CarreraFormData, string>>;
    processing: boolean;
    facultades: FacultadItem[];
    pensums: Pensum[];
    onSubmit: FormEventHandler;
    submitLabel: string;
}

const inputClass =
    'mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm';

const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300';

const errorClass = 'text-red-500 dark:text-red-400 text-xs mt-1';

export default function CarreraForm({
    data,
    setData,
    errors,
    processing,
    facultades,
    pensums,
    onSubmit,
    submitLabel,
}: Props) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            {/* Nombre de la Carrera */}
            <div>
                <label className={labelClass}>Nombre de la Carrera</label>
                <input
                    type="text"
                    value={data.nombre}
                    onChange={(e) => setData('nombre', e.target.value)}
                    className={inputClass}
                />
                {errors.nombre && <p className={errorClass}>{errors.nombre}</p>}
            </div>

            {/* Select Facultad */}
            <div>
                <label className={labelClass}>Facultad</label>
                <select
                    value={data.facultad_id}
                    onChange={(e) => setData('facultad_id', e.target.value)}
                    className={inputClass}
                >
                    <option value="">-- Seleccionar Facultad --</option>
                    {facultades.map((f) => (
                        <option key={f.id} value={f.id}>
                            {f.facultad}
                        </option>
                    ))}
                </select>
                {errors.facultad_id && <p className={errorClass}>{errors.facultad_id}</p>}
            </div>

            {/* Select Pensum */}
            <div>
                <label className={labelClass}>Pensum Asignado</label>
                <select
                    value={data.pensum_id}
                    onChange={(e) => setData('pensum_id', e.target.value)}
                    className={inputClass}
                >
                    <option value="">-- Seleccionar Pensum --</option>
                    {pensums.map((p:any) => (
                        <option key={p.id} value={p.id}>
                            Ciclo {p.ciclo} ({p.ano_plan})
                        </option>
                    ))}
                </select>
                {errors.pensum_id && <p className={errorClass}>{errors.pensum_id}</p>}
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
                    Carrera activa
                </label>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row sm:justify-end gap-3 mt-6">
                <Link
                    href={route('carreras.index')}
                    className="px-4 py-2 text-center border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                    Cancelar
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:opacity-50 transition"
                >
                    <MdSave className="h-5 w-5" />
                    {submitLabel}
                </button>
            </div>
        </form>
    );
}
