import { Head, Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { PaginatedData } from '@/types/PaginatedData';
import { useEffect, useState } from 'react';
import type { Pensum } from '@/types/Pensum';

interface IndexProps {
    pensums: PaginatedData<Pensum>;
    filters?: { search?: string };
}

export default function Index({ pensums, filters }: IndexProps) {

    console.log(pensums);
    const { delete: destroy } = useForm();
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

    const columns: ColumnDef<Pensum>[] = [
        {
            header: 'Pensum / Plan',
            render: (p) => (
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {p.ano_plan || `Pensum ${p.ano_plan}`}
                </span>
            ),
        },
       
        {
            header: 'Acciones',
            align: 'right',
            render: (p) => (
                <div className="space-x-3">
                    <Link href={route('pensums.edit', p.id)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 font-medium">
                        Editar
                    </Link>
                    <button onClick={() => confirm('¿Eliminar?') && destroy(route('pensums.destroy', p.id))} className="text-red-600 hover:text-red-900 dark:text-red-400 font-medium">
                        Eliminar
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Pensums" />
            <div className="max-w-7xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Pensums</h1>
                    <Link href={route('pensums.create')} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                        + Nuevo Pensum
                    </Link>
                </div>

                <DataTable
                    data={pensums?.data || []}
                    columns={columns}
                    searchPlaceholder="Buscar pensum..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    paginationLinks={pensums?.links}
                />
            </div>
        </AuthenticatedLayout>
    );
}