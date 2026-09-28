import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { toast } from 'sonner';
import { MdSearch, MdChevronLeft, MdChevronRight, MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import { confirmDelete } from '@/Components/confirmActions';

export interface ColumnDef<T> {
  header: string;
  accessorKey?: keyof T;
  render?: (row: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  paginationLinks?: PaginationLink[];

  /**
   * Nombre base del recurso de rutas Laravel (ej. "estudiantes").
   * Se usa para construir automáticamente:
   *   - `${resource}.show`     → botón Ver
   *   - `${resource}.edit`     → botón Editar (siempre visible)
   *   - `${resource}.destroy`  → botón Eliminar (siempre visible)
   */
  resource: string;

  /** Muestra el botón "Ver". Por defecto: false. */
  showView?: boolean;

  /**
   * Devuelve un texto identificador de la fila (ej. nombre completo)
   * para mostrarlo en el mensaje de confirmación de eliminación.
   */
  getRowLabel: (row: T) => string;

  /** Mensaje de éxito personalizado al eliminar. Opcional. */
  onDeleteSuccessMessage?: (row: T) => string;

      resourceParams?: (string | number)[]; // ej. [estudianteId] para rutas anidadas

}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  searchPlaceholder = 'Buscar...',
  searchValue,
  onSearchChange,
  paginationLinks,
  resource,
  showView = false,
  getRowLabel,
  onDeleteSuccessMessage,
    resourceParams = [],

}: DataTableProps<T>) {
  const [internalSearch, setInternalSearch] = useState('');

  const isServerSearch = onSearchChange !== undefined;
  const currentSearch = isServerSearch ? (searchValue ?? '') : internalSearch;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (isServerSearch) {
      onSearchChange(val);
    } else {
      setInternalSearch(val);
    }
  };

  const renderPaginationLabel = (label: string) => {
    const clean = label.replace(/&laquo;|&raquo;/g, '').trim();

    if (label.includes('&laquo;') || clean.toLowerCase() === 'previous') {
      return <MdChevronLeft className="h-5 w-5" />;
    }
    if (label.includes('&raquo;') || clean.toLowerCase() === 'next') {
      return <MdChevronRight className="h-5 w-5" />;
    }
    return clean;
  };
 const buildRoute = (routeName: string, row: T) => {
    return route(routeName, [...resourceParams, row.id]);
  };

  /**
   * Lógica de eliminación centralizada: confirmación vía Sonner +
   * petición DELETE + toast de resultado. Se reutiliza igual en
   * cualquier tabla que use este componente, solo cambia `resource`.
   */
  const handleDelete = (row: T) => {
    const label = getRowLabel(row);

    confirmDelete(label, () => {
      router.delete(buildRoute(`${resource}.destroy`, row), {
        onSuccess: () =>
          toast.success(
            onDeleteSuccessMessage
              ? onDeleteSuccessMessage(row)
              : `"${label}" eliminado correctamente.`
          ),
        onError: () => toast.error(`Ocurrió un error al eliminar "${label}".`),
      });
    });
  };

  // La columna de Acciones siempre se agrega al final.
  // "Ver" es condicional a `showView`; Editar y Eliminar siempre aparecen.
  const allColumns: ColumnDef<T>[] = [
    ...columns,
    {
      header: 'Acciones',
      align: 'right',
      render: (row: T) => (
        <div className="flex items-center justify-end gap-2">
          {showView && (
            <Link
               href={buildRoute(`${resource}.show`, row)}
              title="Ver"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 transition-colors"
            >
              <MdVisibility className="h-5 w-5" />
            </Link>
          )}
          <Link
            href={buildRoute(`${resource}.edit`, row)}
            title="Editar"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors"
          >
            <MdEdit className="h-5 w-5" />
          </Link>
          <button
            onClick={() => handleDelete(row)}
            title="Eliminar"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500 transition-colors"
          >
            <MdDelete className="h-5 w-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Barra de Búsqueda */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="relative w-full sm:w-72">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
          <input
            type="text"
            value={currentSearch}
            onChange={handleInputChange}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition placeholder-gray-400 dark:placeholder-gray-500"
          />
        </div>
      </div>

      {/* Contenedor de la Tabla */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto border border-gray-100 dark:border-gray-700">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              {allColumns.map((col, index) => (
                <th
                  key={index}
                  className={`p-4 ${
                    col.align === 'right'
                      ? 'text-right'
                      : col.align === 'center'
                      ? 'text-center'
                      : 'text-left'
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-sm">
            {data.length > 0 ? (
              data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition">
                  {allColumns.map((col, index) => (
                    <td
                      key={index}
                      className={`p-4 text-gray-700 dark:text-gray-300 ${
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left'
                      }`}
                    >
                      {col.render
                        ? col.render(row)
                        : col.accessorKey
                        ? String(row[col.accessorKey] ?? '')
                        : null}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={allColumns.length}
                  className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm"
                >
                  No se encontraron resultados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Navegación de Paginación */}
      {paginationLinks && paginationLinks.length > 3 && (
        <div className="flex flex-wrap justify-center items-center gap-1 pt-2">
          {paginationLinks.map((link, key) =>
            link.url === null ? (
              <span
                key={key}
                className="flex items-center justify-center min-w-[2.25rem] h-9 px-2 text-sm text-gray-400 dark:text-gray-600 rounded-md cursor-not-allowed"
              >
                {renderPaginationLabel(link.label)}
              </span>
            ) : (
              <Link
                key={key}
                href={link.url}
                preserveState
                className={`flex items-center justify-center min-w-[2.25rem] h-9 px-2 text-sm rounded-md transition ${
                  link.active
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {renderPaginationLabel(link.label)}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}
