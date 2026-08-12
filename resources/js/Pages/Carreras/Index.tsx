import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { MdAdd } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { PaginatedData } from '@/types/PaginatedData';
import type { Carrera } from '@/types/Carreras';

interface IndexProps {
    carreras: PaginatedData<Carrera>;
    filters?: { search?: string };
}

export default function Index({ carreras, filters }: IndexProps) {
    const [search, setSearch] = useState(filters?.search || '');

    useEffect(() => {
        if (search === (filters?.search || '')) return;

        const timer = setTimeout(() => {
            router.get(
                route('carreras.index'),
                { search },
                { preserveState: true, replace: true }
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    // Columnas de datos propios de Carrera. Ya NO se define aquí
    // la columna "Acciones" — DataTable la agrega automáticamente.
    const columns: ColumnDef<Carrera>[] = [
        {
            header: 'Nombre de la Carrera',
            accessorKey: 'nombre',
            render: (c) => (
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {c.nombre}
                </span>
            ),
        },
        {
            header: 'Facultad',
            render: (c) => (
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {c.facultad?.facultad || 'N/A'}
                </span>
            ),
        },
        {
            header: 'Estado',
            render: (c) => (
                <span
                    className={`px-2.5 py-1 text-xs rounded-full font-semibold inline-block ${
                        c.estado
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                    }`}
                >
                    {c.estado ? 'Activa' : 'Inactiva'}
                </span>
            ),
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Carreras" />
            <div className="max-w-7xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Carreras
                    </h1>
                    <Link
                        href={route('carreras.create')}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition"
                    >
                        <MdAdd className="h-5 w-5" />
                        Nueva Carrera
                    </Link>
                </div>

                <DataTable<Carrera>
                    data={carreras?.data || []}
                    columns={columns}
                    searchPlaceholder="Buscar carrera o facultad..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    paginationLinks={carreras?.links}
                    resource="carreras"
                    getRowLabel={(row) => row.nombre}
                />
            </div>
        </AuthenticatedLayout>
    );
}
