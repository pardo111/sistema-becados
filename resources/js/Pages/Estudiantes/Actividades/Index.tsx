import { Head, Link } from '@inertiajs/react';
import { MdArrowBack, MdAdd, MdImage, MdPictureAsPdf, MdGridOn } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import HorasProgressBar from '@/Components/HorasProgressBar';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { ActividadEstudiante } from '@/types/Actividad';

interface Props {
    estudiante: { id: number; nombres: string; apellidos: string; tipo_beca: string };
    registros: ActividadEstudiante[];
    horasRequeridas: number;
    horasAcumuladas: number;
    cicloActual: string;
}

const iconosComprobante = {
    imagen: MdImage,
    pdf: MdPictureAsPdf,
    excel: MdGridOn,
};

export default function Index({ estudiante, registros, horasRequeridas, horasAcumuladas, cicloActual }: Props) {
    const columns: ColumnDef<ActividadEstudiante>[] = [
        {
            header: 'Actividad',
            render: (r) => (
                <span className="font-medium text-gray-900 dark:text-gray-100">
                    {r.actividad?.actividad ?? 'N/A'}
                </span>
            ),
        },
        {
            header: 'Horas',
            render: (r) => <span className="text-gray-700 dark:text-gray-300">{r.horas}h</span>,
        },
        {
            header: 'Fecha',
            render: (r) => (
                <span className="text-gray-700 dark:text-gray-300">
                    {new Date(r.fecha_realizo).toLocaleDateString('es-ES')}
                </span>
            ),
        },
        {
            header: 'Ciclo',
            render: (r) => <span className="text-gray-700 dark:text-gray-300">{r.ciclo}</span>,
        },
        {
            header: 'Comprobante',
            render: (r) => {
                if (!r.comprobante_path) {
                    return <span className="text-xs text-gray-400">Sin adjuntar</span>;
                }
                const Icon = iconosComprobante[r.comprobante_tipo ?? 'imagen'];
                return (
                        <a
                        href={`/storage/${r.comprobante_path}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        <Icon className="h-4 w-4" />
                        Ver
                    </a>
                );
            },
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title={`Actividades de ${estudiante.nombres}`} />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="flex items-center gap-3">
                        <Link
                            href={route('estudiantes.show', estudiante.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                            <MdArrowBack className="h-4 w-4" />
                        </Link>
                        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-100">
                            Actividades de {estudiante.nombres} {estudiante.apellidos}
                        </h1>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5">
                        <HorasProgressBar acumuladas={horasAcumuladas} requeridas={horasRequeridas} />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            Ciclo actual: {cicloActual}
                        </p>
                    </div>

                    <div className="flex justify-end">
                        <Link
                            href={route('estudiantes.actividades.create', estudiante.id)}
                            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                        >
                            <MdAdd className="h-5 w-5" />
                            Registrar actividad
                        </Link>
                    </div>

                   <DataTable<ActividadEstudiante>
    data={registros}
    columns={columns}
    resource="estudiantes.actividades"
    resourceParams={[estudiante.id]}
    getRowLabel={(r) => r.actividad?.actividad ?? 'esta actividad'}
/>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
