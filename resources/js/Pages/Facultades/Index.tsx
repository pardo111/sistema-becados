import { Head, Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { PaginatedData } from '@/types/PaginatedData';
import { useEffect, useState } from 'react';

interface Facultad {
    id: number;
    facultad: string;
    estado: boolean;
}

interface IndexProps {
    facultades: PaginatedData<Facultad>;
    filters?: { search?: string };
}

export default function Index({ facultades, filters }: IndexProps) {
    const { delete: destroy } = useForm();
    const [search, setSearch] = useState(filters?.search || '');

    useEffect(() => {
        if (search === (filters?.search || '')) return;

        const timer = setTimeout(() => {
            router.get(
                route('facultades.index'),
                { search },
                { preserveState: true, replace: true }
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    const columns: ColumnDef<Facultad>[] = [
        {
            header: 'Facultad',
            accessorKey: 'facultad',
            render: (f) => (
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {f.facultad}
                </span>
            ),
        },
        {
            header: 'Estado',
            render: (f) => (
                <span className={`px-2.5 py-1 text-xs rounded-full font-semibold inline-block ${
                    f.estado ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                }`}>
                    {f.estado ? 'Activa' : 'Inactiva'}
                </span>
            ),
        },
        {
            header: 'Acciones',
            align: 'right',
            render: (f) => (
                <div className="space-x-3">
                    <Link href={route('facultades.edit', f.id)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 font-medium">
                        Editar
                    </Link>
                    <button onClick={() => confirm('¿Eliminar?') && destroy(route('facultades.destroy', f.id))} className="text-red-600 hover:text-red-900 dark:text-red-400 font-medium">
                        Eliminar
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Facultades" />
            <div className="max-w-7xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Facultades</h1>
                    <Link href={route('facultades.create')} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                        + Nueva Facultad
                    </Link>
                </div>

                <DataTable
                    data={facultades?.data || []}
                    columns={columns}
                    searchPlaceholder="Buscar facultad..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    paginationLinks={facultades?.links}
                />
            </div>
        </AuthenticatedLayout>
    );
}