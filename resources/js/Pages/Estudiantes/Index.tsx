import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { MdAdd } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import { Carrera } from '@/types/Carreras';
import { Estudiante } from '@/types/Estudiante';
import { PaginatedData } from '@/types/PaginatedData';
import { useFlashToast } from '@/Components/userFlashToast';

interface Props {
    estudiantes: PaginatedData<Estudiante>;
    carreras: Carrera[];
    filters: {
        search?: string;
        carrera_id?: string;
    };
}

export default function Index({ estudiantes, carreras, filters }: Props) {
    useFlashToast();

    const [search, setSearch] = useState(filters.search ?? '');
    const [carreraId, setCarreraId] = useState(filters.carrera_id ?? '');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = setTimeout(() => {
            router.get(
                route('estudiantes.index'),
                { search, carrera_id: carreraId },
                { preserveState: true, replace: true }
            );
        }, 350);

        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    const handleCarreraChange = (value: string) => {
        setCarreraId(value);
        router.get(
            route('estudiantes.index'),
            { search, carrera_id: value },
            { preserveState: true, replace: true }
        );
    };

    // Columnas de datos propias de Estudiante. Ya NO se define aquí
    // la columna "Acciones" — DataTable la agrega automáticamente.
    const columns: ColumnDef<Estudiante>[] = [
        {
            header: 'Nombre',
            render: (row) => (
                <span className="font-medium text-gray-900 dark:text-gray-100">
                    {row.nombres} {row.apellidos}
                </span>
            ),
        },
        {
            header: 'Email',
            render: (row) => (
                <span className="text-gray-700 dark:text-gray-300">{row.email}</span>
            ),
        },
        {
            header: 'Carrera',
            render: (row) => (
                <span className="text-gray-700 dark:text-gray-300">
                    {row.carrera?.nombre ?? '-'}
                </span>
            ),
        },
        {
            header: 'Beca',
            render: (row) => (
                <span className="capitalize text-gray-700 dark:text-gray-300">
                    {row.tipo_beca}
                </span>
            ),
        },
        {
            header: 'Estado',
            align: 'center',
            render: (row) => (
                <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                        row.estado
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400'
                            : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400'
                    }`}
                >
                    {row.estado ? 'Activo' : 'Inactivo'}
                </span>
            ),
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Estudiantes" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                            Estudiantes
                        </h1>
                        <div className="flex items-center gap-3">
                            <select
                                value={carreraId}
                                onChange={(e) => handleCarreraChange(e.target.value)}
                                className="rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 text-sm shadow-sm"
                            >
                                <option value="">Todas las carreras</option>
                                {carreras.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.nombre}
                                    </option>
                                ))}
                            </select>
                            <Link
                                href={route('estudiantes.create')}
                                className="flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 whitespace-nowrap"
                            >
                                <MdAdd className="h-5 w-5" />
                                Nuevo estudiante
                            </Link>
                        </div>
                    </div>

                    <DataTable<Estudiante>
                        data={estudiantes.data}
                        columns={columns}
                        searchPlaceholder="Buscar por nombre, apellido o email"
                        searchValue={search}
                        onSearchChange={setSearch}
                        paginationLinks={estudiantes.links}
                        resource="estudiantes"
                        showView
                        getRowLabel={(row) => `${row.nombres} ${row.apellidos}`}
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
