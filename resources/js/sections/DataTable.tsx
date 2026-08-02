import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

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
  // Búsqueda del servidor
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  // Links de paginación enviados por Laravel (ej. materias.links)
  paginationLinks?: PaginationLink[];
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  searchPlaceholder = 'Buscar...',
  searchValue,
  onSearchChange,
  paginationLinks,
}: DataTableProps<T>) {
  // Estado local como respaldo si no se usa búsqueda del servidor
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

  return (
    <div className="space-y-4">
      {/* Barra de Búsqueda */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <input
          type="text"
          value={currentSearch}
          onChange={handleInputChange}
          placeholder={searchPlaceholder}
          className="w-full sm:w-72 px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition placeholder-gray-400 dark:placeholder-gray-500"
        />
      </div>

      {/* Contenedor de la Tabla */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto border border-gray-100 dark:border-gray-700">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              {columns.map((col, index) => (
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
                  {columns.map((col, index) => (
                    <td
                      key={index}
                      className={`p-4 ${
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
                  colSpan={columns.length}
                  className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm"
                >
                  No se encontraron resultados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Navegación de Paginación de Laravel/Inertia */}
      {paginationLinks && paginationLinks.length > 3 && (
        <div className="flex flex-wrap justify-center items-center gap-1 pt-2">
          {paginationLinks.map((link, key) => (
            link.url === null ? (
              <span
                key={key}
                className="px-3 py-1.5 text-sm text-gray-400 dark:text-gray-600 rounded-md cursor-not-allowed"
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ) : (
              <Link
                key={key}
                href={link.url}
                preserveState
                className={`px-3 py-1.5 text-sm rounded-md transition ${
                  link.active
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            )
          ))}
        </div>
      )}
    </div>
  );
}