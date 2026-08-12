import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { MdAdd } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { DataTable, ColumnDef } from '@/sections/DataTable';
import type { PaginatedData } from '@/types/PaginatedData';
import type { Materia } from '@/types/Materias';

interface IndexProps {
    materias: PaginatedData<Materia>;
    filters?: {
        search?: string;
    };
}

export default function Index({ materias, filters }: IndexProps) {
    // Estado sincronizado con el filtro que viene del backend
    const [search, setSearch] = useState(filters?.search || '');

    // Debounce: espera 300ms después de que terminas de escribir antes de pedir datos a Laravel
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

    // Columnas de datos propios de Materia. Ya NO se define aquí
    // la columna "Acciones" — DataTable la agrega automáticamente
    // (Editar y Eliminar siempre visibles).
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
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                        <MdAdd className="h-5 w-5" />
                        Nueva Materia
                    </Link>
                </div>

                {/* Componente DataTable con Paginación, Búsqueda y Acciones integradas */}
                <DataTable<Materia>
                    data={materias?.data || []}
                    columns={columns}
                    searchPlaceholder="Buscar materia, carrera o estado..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    paginationLinks={materias?.links}
                    resource="materias"
                    getRowLabel={(row) => row.nombre}
                />
            </div>
        </AuthenticatedLayout>
    );
}
