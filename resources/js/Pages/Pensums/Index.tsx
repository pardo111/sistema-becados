import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { MdAdd } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { PaginatedData } from '@/types/PaginatedData';
import type { Pensum } from '@/types/Pensum';

interface IndexProps {
    pensums: PaginatedData<Pensum>;
    filters?: { search?: string };
}

export default function Index({ pensums, filters }: IndexProps) {
    const [search, setSearch] = useState(filters?.search || '');

    useEffect(() => {
        if (search === (filters?.search || '')) return;

        const timer = setTimeout(() => {
            router.get(
                route('pensums.index'),
                { search },
                { preserveState: true, replace: true }
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    // Columnas de datos propios de Pensum. Ya NO se define aquí
    // la columna "Acciones" — DataTable la agrega automáticamente
    // (Editar y Eliminar siempre visibles).
    const columns: ColumnDef<Pensum>[] = [
        {
            header: 'Pensum / Plan',
            render: (p) => (
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {p.ano_plan || `Pensum ${p.ano_plan}`}
                </span>
            ),
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Pensums" />
            <div className="max-w-7xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Pensums
                    </h1>
                    <Link
                        href={route('pensums.create')}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition"
                    >
                        <MdAdd className="h-5 w-5" />
                        Nuevo Pensum
                    </Link>
                </div>

                <DataTable<Pensum>
                    data={pensums?.data || []}
                    columns={columns}
                    searchPlaceholder="Buscar pensum..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    paginationLinks={pensums?.links}
                    resource="pensums"
                    getRowLabel={(p) => String(p.ano_plan || `Pensum ${p.id}`)}
                />
            </div>
        </AuthenticatedLayout>
    );
}
