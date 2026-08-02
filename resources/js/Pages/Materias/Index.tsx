import { Head, Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { PaginatedData } from '@/types/PaginatedData';
import type { Materia } from '@/types/Materias';
import { useEffect, useState } from 'react';

interface IndexProps {
    materias: PaginatedData<Materia>;
    filters?: {
        search?: string;
    };
}

export default function Index({ materias, filters }: IndexProps) {
    const { delete: destroy } = useForm();

    const handleDelete = (id: number) => {
        if (confirm('¿Eliminar materia?')) {
            destroy(route('materias.destroy', id));
        }
    };

    // 1. Estado sincronizado con el filtro que viene del backend
    const [search, setSearch] = useState(filters?.search || '');

    // 2. Debounce: Espera 300ms después de que terminas de escribir antes de pedir datos a Laravel
    useEffect(() => {
        if (search === (filters?.search || '')) return;

        const timer = setTimeout(() => {
            router.get(
                route('materias.index'),
                { search },
                { preserveState: true, replace: true }
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    // Columnas de la tabla
    const columns: ColumnDef<Materia>[] = [
        {
            header: 'Nombre de Materia',
            accessorKey: 'nombre',
            render: (materia) => (
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {materia.nombre}
                </span>
            ),
        },
        {
            header: 'Carrera',
            render: (materia) => (
                <span className="text-gray-600 dark:text-gray-300">
                    {materia.carrera?.nombre || 'N/A'}
                </span>
            ),
        },
        {
            header: 'Estado',
            render: (materia) => (
                <span
                    className={`px-2.5 py-1 text-xs rounded-full font-semibold inline-block ${
                        materia.estado
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                    }`}
                >
                    {materia.estado ? 'Activa' : 'Inactiva'}
                </span>
            ),
        },
        {
            header: 'Acciones',
            align: 'right',
            render: (materia) => (
                <div className="space-x-3">
                    <Link
                        href={route('materias.edit', materia.id)}
                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium"
                    >
                        Editar
                    </Link>
                    <button
                        type="button"
                        onClick={() => handleDelete(materia.id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 font-medium"
                    >
                        Eliminar
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Materias" />

            <div className="max-w-7xl mx-auto p-6 space-y-6">
                {/* Encabezado */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Asignaturas / Materias
                    </h1>
                    <Link
                        href={route('materias.create')}
                        className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                        + Nueva Materia
                    </Link>
                </div>

                {/* Componente DataTable con Paginación y Búsqueda Vinculadas */}
                <DataTable
                    data={materias?.data || []}
                    columns={columns}
                    searchPlaceholder="Buscar materia, carrera o estado..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    paginationLinks={materias?.links}
                />
            </div>
        </AuthenticatedLayout>
    );
}