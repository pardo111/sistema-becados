import { Head, Link } from '@inertiajs/react';
import {
    MdArrowBack,
    MdEdit,
    MdEmail,
    MdPhone,
    MdLocationOn,
    MdCake,
    MdSchool,
    MdCardMembership,
    MdCalendarToday,
    MdCheckCircle,
    MdCancel,
    MdDescription,
    MdDownload,
    MdGrade,
} from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Estudiante } from '@/types/Estudiante';
import ProfilePhotoUploader from './ProfilePhotoUploader';

interface Props {
    estudiante: Estudiante;
}

function InfoRow({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex items-start gap-3 min-w-0 ">
            <div className="shrink-0 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/30">
                <Icon className="h-4 w-4  text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 break-words">
                    {value}
                </p>
            </div>
        </div>
    );
}

function DocumentoLink({ label, ruta }: { label: string; ruta: string | null }) {
    return (
        <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 min-w-0">
                <MdDescription className="h-5 w-5 text-gray-400 dark:text-gray-500 shrink-0" />
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{label}</span>
            </div>
            {ruta ? (
                <a
                    href={`/storage/${ruta}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 shrink-0"
                >
                    <MdDownload className="h-4 w-4" />
                    Descargar
                </a>
            ) : (
                <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0">No entregado</span>
            )}
        </div>
    );
}

export default function Show({ estudiante }: Props) {
    const nombreCompleto = `${estudiante.nombres} ${estudiante.apellidos}`;
    const archivo = estudiante.archivo;

    return (
        <AuthenticatedLayout>
            <Head title={`Estudiante: ${nombreCompleto}`} />

            <div className="py-6 sm:py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                            <Link
                                href={route('estudiantes.index')}
                                className="shrink-0 flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                                title="Volver"
                            >
                                <MdArrowBack className="h-5 w-5" />
                            </Link>
                            <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-100 truncate">
                                Detalle del estudiante
                            </h1>
                        </div>
                        <Link
                            href={route('estudiantes.edit', estudiante.id)}
                            className="flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors shrink-0"
                        >
                            <MdEdit className="h-5 w-5" />
                            Editar
                        </Link>
                    </div>

                    {/* Card principal: foto + datos personales */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                            <ProfilePhotoUploader
                                estudianteId={estudiante.id}
                                fotoActual={estudiante.foto_perfil}
                                nombreCompleto={nombreCompleto}
                            />

                            <div className="flex-1 w-full min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5 text-center sm:text-left">
                                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 break-words">
                                        {nombreCompleto}
                                    </h2>
                                    <span
                                        className={`self-center sm:self-auto px-3 py-1 text-xs rounded-full font-semibold shrink-0 ${
                                            estudiante.estado
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400'
                                                : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400'
                                        }`}
                                    >
                                        {estudiante.estado ? 'Activo' : 'Inactivo'}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                                    <InfoRow icon={MdEmail} label="Email" value={estudiante.email} />
                                    <InfoRow
                                        icon={MdPhone}
                                        label="Teléfono"
                                        value={estudiante.telefono || 'No registrado'}
                                    />
                                    <InfoRow
                                        icon={MdCake}
                                        label="Fecha de nacimiento"
                                        value={new Date(estudiante.fecha_nacimiento).toLocaleDateString('es-ES', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    />
                                    <InfoRow
                                        icon={MdLocationOn}
                                        label="Dirección"
                                        value={estudiante.direccion || 'No registrada'}
                                    />
                                    <InfoRow
                                        icon={MdSchool}
                                        label="Carrera"
                                        value={estudiante.carrera?.nombre ?? '-'}
                                    />
                                    <InfoRow
                                        icon={MdCardMembership}
                                        label="Tipo de beca"
                                        value={<span className="capitalize">{estudiante.tipo_beca}</span>}
                                    />
                                    <InfoRow
                                        icon={MdCalendarToday}
                                        label="Año de inicio de beca"
                                        value={estudiante.ano_inicio_beca}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card: Expediente / Archivos */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100 mb-5">
                            Expediente académico
                        </h3>

                        {archivo ? (
                            <div className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-5">
                                    <InfoRow
                                        icon={MdGrade}
                                        label="Mejor nota"
                                        value={archivo.mejor_nota ?? 'Sin registrar'}
                                    />
                                    <InfoRow
                                        icon={archivo.entrego_documento ? MdCheckCircle : MdCancel}
                                        label="Documentos entregados"
                                        value={archivo.entrego_documento ? 'Sí' : 'No'}
                                    />
                                    <InfoRow
                                        icon={MdCalendarToday}
                                        label="Fecha de entrega"
                                        value={
                                            archivo.fecha_entrega
                                                ? new Date(archivo.fecha_entrega).toLocaleDateString('es-ES')
                                                : 'No registrada'
                                        }
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                    <DocumentoLink label="Ficha de notas" ruta={archivo.ruta_ficha_notas} />
                                    <DocumentoLink
                                        label="Formulario actualizado"
                                        ruta={archivo.ruta_formulario_actualizado}
                                    />
                                    <DocumentoLink label="Horas de actividad" ruta={archivo.ruta_horas_actividad} />
                                    <DocumentoLink
                                        label="Materias inscritas"
                                        ruta={archivo.ruta_materias_inscritas}
                                    />
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Este estudiante aún no tiene expediente registrado.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
