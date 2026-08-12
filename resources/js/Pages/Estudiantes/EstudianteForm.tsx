import { FormEventHandler } from 'react';
import { MdSave } from 'react-icons/md';
import { Carrera } from '@/types/Carreras';
import { TipoBeca } from '@/types/Estudiante';
import { InertiaFormProps } from '@inertiajs/react';
import { useFieldValidation } from '@/hooks/useFieldValidation';
import { validators, onlyDigitsInputHandler } from '@/lib/validators';

export interface EstudianteFormData {
    nombres: string;
    apellidos: string;
    email: string;
    telefono: string;
    direccion: string;
    fecha_nacimiento: string;
    carrera_id: string;
    tipo_beca: TipoBeca | '';
    ano_inicio_beca: string;
    estado: boolean;
    [key: string]: any;
}

interface Props {
    data: EstudianteFormData;
    setData: InertiaFormProps<EstudianteFormData>['setData'];
    errors: Partial<Record<keyof EstudianteFormData, string>>;
    processing: boolean;
    carreras: Carrera[];
    onSubmit: FormEventHandler;
    submitLabel: string;
}

const TIPOS_BECA: TipoBeca[] = ['media', 'gobierno', 'total', 'otra institucion'];

const AÑO_MINIMO = 2000;
const AÑO_ACTUAL = new Date().getFullYear();
const AÑOS_DISPONIBLES = Array.from(
    { length: AÑO_ACTUAL - AÑO_MINIMO + 1 },
    (_, i) => AÑO_ACTUAL - i
);

const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300';
const errorClass = 'mt-1 text-sm text-red-600 dark:text-red-400';

/**
 * Genera las clases del input según su estado de validación local.
 * Verde = válido, Rojo = inválido, Gris = sin tocar (idle).
 */
function getInputClass(status: 'idle' | 'valid' | 'invalid' | undefined): string {
    const base =
        'mt-1 block w-full rounded-lg shadow-sm text-sm dark:bg-gray-900 dark:text-gray-100 transition-colors focus:outline-none focus:ring-2';

    if (status === 'valid') {
        return `${base} border-green-500 dark:border-green-500 focus:ring-green-500 focus:border-green-500`;
    }
    if (status === 'invalid') {
        return `${base} border-red-500 dark:border-red-500 focus:ring-red-500 focus:border-red-500`;
    }
    return `${base} border-gray-300 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500`;
}

export default function EstudianteForm({
    data,
    setData,
    errors,
    processing,
    carreras,
    onSubmit,
    submitLabel,
}: Props) {
    const { status, validateField } = useFieldValidation();



    return (
        <form
            onSubmit={onSubmit}
            className="space-y-6 rounded-xl bg-white dark:bg-gray-800 p-4 sm:p-6 shadow border border-gray-100 dark:border-gray-700"
        >
            <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
                {/* Nombres */}
                <div>
                    <label className={labelClass}>Nombres</label>
                    <div className="relative">
                        <input
                            type="text"
                            maxLength={30}
                            value={data.nombres}
                            onChange={(e) => setData('nombres', e.target.value)}
                            onBlur={(e) => validateField('nombres', e.target.value, validators.soloLetras)}
                            className={`${getInputClass(status.nombres)} pr-10`}
                        />
                    </div>
                    {errors.nombres && <p className={errorClass}>{errors.nombres}</p>}
                </div>

                {/* Apellidos */}
                <div>
                    <label className={labelClass}>Apellidos</label>
                    <div className="relative">
                        <input
                            type="text"
                            maxLength={30}
                            value={data.apellidos}
                            onChange={(e) => setData('apellidos', e.target.value)}
                            onBlur={(e) => validateField('apellidos', e.target.value, validators.soloLetras)}
                            className={`${getInputClass(status.apellidos)} pr-10`}
                        />
                    </div>
                    {errors.apellidos && <p className={errorClass}>{errors.apellidos}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className={labelClass}>Email</label>
                    <div className="relative">
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            onBlur={(e) => validateField('email', e.target.value, validators.email)}
                            className={`${getInputClass(status.email)} pr-10`}
                        />
                    </div>
                    {errors.email && <p className={errorClass}>{errors.email}</p>}
                </div>

                {/* Teléfono */}
                <div>
                    <label className={labelClass}>Teléfono</label>
                    <div className="relative">
                        <input
                            type="tel"
                            inputMode="numeric"
                            maxLength={15}
                            value={data.telefono}
                            onChange={(e) =>
                                setData('telefono', onlyDigitsInputHandler(e.target.value, 15))
                            }
                            onBlur={(e) => validateField('telefono', e.target.value, validators.telefono)}
                            placeholder="Solo números, ej: 71234567"
                            className={`${getInputClass(status.telefono)} pr-10`}
                        />
                    </div>
                    {errors.telefono && <p className={errorClass}>{errors.telefono}</p>}
                </div>

                {/* Dirección */}
                <div className="sm:col-span-2">
                    <label className={labelClass}>Dirección</label>
                    <textarea
                        value={data.direccion}
                        onChange={(e) => setData('direccion', e.target.value)}
                        rows={2}
                        className={getInputClass('idle')}
                    />
                    {errors.direccion && <p className={errorClass}>{errors.direccion}</p>}
                </div>

                {/* Fecha de nacimiento */}
                <div>
                    <label className={labelClass}>Fecha de nacimiento</label>
                    <div className="relative">
                        <input
                            type="date"
                            value={data.fecha_nacimiento}
                            onChange={(e) => setData('fecha_nacimiento', e.target.value)}
                            onBlur={(e) =>
                                validateField('fecha_nacimiento', e.target.value, validators.fechaNacimiento)
                            }
                            className={`${getInputClass(status.fecha_nacimiento)} pr-10`}
                        />
                    </div>
                    {errors.fecha_nacimiento && <p className={errorClass}>{errors.fecha_nacimiento}</p>}
                    {status.fecha_nacimiento === 'invalid' && !errors.fecha_nacimiento && (
                        <p className={errorClass}>El estudiante debe tener al menos 17 años.</p>
                    )}
                </div>

                {/* Carrera */}
                <div>
                    <label className={labelClass}>Carrera</label>
                    <select
                        value={data.carrera_id}
                        onChange={(e) => setData('carrera_id', e.target.value)}
                        className={getInputClass('idle')}
                    >
                        <option value="">Seleccione una carrera</option>
                        {carreras.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.nombre}
                            </option>
                        ))}
                    </select>
                    {errors.carrera_id && <p className={errorClass}>{errors.carrera_id}</p>}
                </div>

                {/* Tipo de beca */}
                <div>
                    <label className={labelClass}>Tipo de beca</label>
                    <select
                        value={data.tipo_beca}
                        onChange={(e) => setData('tipo_beca', e.target.value as TipoBeca)}
                        className={getInputClass('idle')}
                    >
                        <option value="">Seleccione un tipo</option>
                        {TIPOS_BECA.map((tipo) => (
                            <option key={tipo} value={tipo} className="capitalize">
                                {tipo}
                            </option>
                        ))}
                    </select>
                    {errors.tipo_beca && <p className={errorClass}>{errors.tipo_beca}</p>}
                </div>

                {/* Año de inicio de beca */}
                <div>
                    <label className={labelClass}>Año de inicio de beca</label>
                    <select
                        value={data.ano_inicio_beca}
                        onChange={(e) => setData('ano_inicio_beca', e.target.value)}
                        className={getInputClass('idle')}
                    >
                        <option value="">Seleccione un año</option>
                        {AÑOS_DISPONIBLES.map((año) => (
                            <option key={año} value={año}>
                                {año}
                            </option>
                        ))}
                    </select>
                    {errors.ano_inicio_beca && <p className={errorClass}>{errors.ano_inicio_beca}</p>}
                </div>

                {/* Estado */}
                <div className="flex items-center gap-2 pt-6">
                    <input
                        type="checkbox"
                        id="estado"
                        checked={data.estado}
                        onChange={(e) => setData('estado', e.target.checked)}
                        className="rounded border-gray-300 dark:border-gray-600 text-indigo-600 focus:ring-indigo-500"
                    />
                    <label htmlFor="estado" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Estudiante activo
                    </label>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-end gap-3 border-t border-gray-100 dark:border-gray-700 pt-4">
                <button
                    type="submit"
                    disabled={processing}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-50 transition-colors"
                >
                    <MdSave className="h-5 w-5" />
                    {submitLabel}
                </button>
            </div>
        </form>
    );
}
