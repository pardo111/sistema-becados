import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

interface AuthenticatedLayoutProps {
    header?: React.ReactNode;
    children: React.ReactNode;
}

export default function AuthenticatedLayout({ header, children }: AuthenticatedLayoutProps) {
    const user = usePage().props.auth.user as { name: string; email: string };
    const appUniversityName = import.meta.env.VITE_UNIVERSITY_ACRONYMS;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [showingAcademicaMobile, setShowingAcademicaMobile] = useState(false);
    const [showingBecadosMobile, setShowingBecadosMobile] = useState(false);

    // Estado para el modo oscuro
    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return (
                localStorage.getItem('theme') === 'dark' ||
                (!('theme' in localStorage) &&
                    window.matchMedia('(prefers-color-scheme: dark)').matches)
            );
        }
        return false;
    });

    // Aplicar o remover la clase 'dark' en el elemento <html>
    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode((prev) => !prev);
    };

    // Verificar si alguna ruta de Académica está activa
    const isAcademicaActive =
        route().current('facultades.*') ||
        route().current('carreras.*') ||
        route().current('pensums.*') ||
        route().current('materias.*');

    // Verificar si alguna ruta de Becados está activa
    const isBecadosActive =
        route().current('estudiantes.*') ||
        route().current('documentos-ciclo.*');

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            {/* Nav principal con efecto glassmorphism suave */}
            <nav className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/80 backdrop-blur-md dark:border-gray-700/80 dark:bg-gray-800/80">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center text-gray-900 dark:text-white font-black text-2xl">
                                {appUniversityName}
                            </div>

                            <div className="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex sm:items-center">
                                <NavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard')}
                                >
                                    Inicio
                                </NavLink>

                                {/* Dropdown Académica (Escritorio) */}
                                <div className="relative inline-flex items-center">
                                    <Dropdown>
                                        <Dropdown.Trigger>
                                            <button
                                                type="button"
                                                className={`inline-flex items-center gap-1.5 px-1 pt-1 border-b-2 text-sm font-medium leading-5 transition duration-150 ease-in-out focus:outline-none ${
                                                    isAcademicaActive
                                                        ? 'border-indigo-400 text-gray-900 dark:border-indigo-600 dark:text-gray-100'
                                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-700'
                                                }`}
                                            >
                                                <span>Académica</span>
                                                <svg
                                                    className="h-4 w-4 text-gray-400 dark:text-gray-500"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </Dropdown.Trigger>

                                        <Dropdown.Content align="left" width="48">
                                            <Dropdown.Link href={route('facultades.index')}>
                                                Facultades
                                            </Dropdown.Link>
                                            <Dropdown.Link href={route('carreras.index')}>
                                                Carreras
                                            </Dropdown.Link>
                                            <Dropdown.Link href={route('pensums.index')}>
                                                Pensums
                                            </Dropdown.Link>
                                            <Dropdown.Link href={route('materias.index')}>
                                                Materias
                                            </Dropdown.Link>
                                        </Dropdown.Content>
                                    </Dropdown>
                                </div>

                                {/* Dropdown Becados (Escritorio) */}
                                <div className="relative inline-flex items-center">
                                    <Dropdown>
                                        <Dropdown.Trigger>
                                            <button
                                                type="button"
                                                className={`inline-flex items-center gap-1.5 px-1 pt-1 border-b-2 text-sm font-medium leading-5 transition duration-150 ease-in-out focus:outline-none ${
                                                    isBecadosActive
                                                        ? 'border-indigo-400 text-gray-900 dark:border-indigo-600 dark:text-gray-100'
                                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-700'
                                                }`}
                                            >
                                                <span>Becados</span>
                                                <svg
                                                    className="h-4 w-4 text-gray-400 dark:text-gray-500"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </Dropdown.Trigger>

                                        <Dropdown.Content align="left" width="56">
                                            <Dropdown.Link href={route('estudiantes.index')}>
                                                Información General
                                            </Dropdown.Link>
                                            <Dropdown.Link href={route('documentos-ciclo.index')}>
                                                Control de Documentación
                                            </Dropdown.Link>
                                        </Dropdown.Content>
                                    </Dropdown>
                                </div>
                            </div>
                        </div>

                        {/* Controles de la derecha (Escritorio) */}
                        <div className="hidden sm:ms-6 sm:flex sm:items-center sm:gap-3">
                            <button
                                type="button"
                                onClick={toggleDarkMode}
                                aria-label="Cambiar tema"
                                className="inline-flex items-center justify-center rounded-lg border border-gray-200/80 bg-white p-2 text-gray-500 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-gray-600 dark:hover:bg-gray-700/50 dark:hover:text-gray-200"
                            >
                                {darkMode ? (
                                    <svg className="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                    </svg>
                                )}
                            </button>

                            {/* Dropdown de usuario */}
                            <div className="relative ms-1">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-lg">
                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-2 rounded-lg border border-gray-200/80 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700/50 dark:focus:border-indigo-400"
                                            >
                                                <span>{user.name}</span>
                                                <svg
                                                    className="h-4 w-4 text-gray-400 transition-transform duration-200 ease-in-out group-hover:text-gray-500 dark:text-gray-500"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content align="right" width="48">
                                        <Dropdown.Link href={route('profile.edit')}>
                                            Perfil
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                        >
                                            Cerrar sesión
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Botón de Menú Móvil + Toggle Móvil */}
                        <div className="-me-2 flex items-center gap-2 sm:hidden">
                            <button
                                type="button"
                                onClick={toggleDarkMode}
                                aria-label="Cambiar tema"
                                className="inline-flex items-center justify-center rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                            >
                                {darkMode ? (
                                    <svg className="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                    </svg>
                                )}
                            </button>

                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="inline-flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors duration-150 hover:bg-gray-100 hover:text-gray-700 focus:bg-gray-100 focus:outline-none dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200 dark:focus:bg-gray-800"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Desplegable móvil */}
                <div
                    className={
                        (showingNavigationDropdown ? 'block' : 'hidden') +
                        ' sm:hidden border-t border-gray-200/60 bg-white dark:border-gray-700/60 dark:bg-gray-800'
                    }
                >
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink
                            href={route('dashboard')}
                            active={route().current('dashboard')}
                        >
                            Inicio
                        </ResponsiveNavLink>

                        {/* Acordeón Móvil para Académica */}
                        <div>
                            <button
                                onClick={() => setShowingAcademicaMobile(!showingAcademicaMobile)}
                                className={`flex w-full items-center justify-between py-2 pe-4 ps-3 border-l-4 text-start text-base font-medium transition duration-150 ease-in-out ${
                                    isAcademicaActive
                                        ? 'border-indigo-400 text-indigo-700 bg-indigo-50/50 dark:border-indigo-600 dark:text-indigo-300 dark:bg-indigo-900/20'
                                        : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700/50'
                                }`}
                            >
                                <span>Académica</span>
                                <svg
                                    className={`h-4 w-4 transform transition-transform duration-200 ${
                                        showingAcademicaMobile ? 'rotate-180' : ''
                                    }`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {showingAcademicaMobile && (
                                <div className="ps-4 space-y-1 bg-gray-50/50 dark:bg-gray-800/50 py-1">
                                    <ResponsiveNavLink
                                        href={route('facultades.index')}
                                        active={route().current('facultades.*')}
                                    >
                                        Facultades
                                    </ResponsiveNavLink>
                                    <ResponsiveNavLink
                                        href={route('carreras.index')}
                                        active={route().current('carreras.*')}
                                    >
                                        Carreras
                                    </ResponsiveNavLink>
                                    <ResponsiveNavLink
                                        href={route('pensums.index')}
                                        active={route().current('pensums.*')}
                                    >
                                        Pensums
                                    </ResponsiveNavLink>
                                    <ResponsiveNavLink
                                        href={route('materias.index')}
                                        active={route().current('materias.*')}
                                    >
                                        Materias
                                    </ResponsiveNavLink>
                                </div>
                            )}
                        </div>

                        {/* Acordeón Móvil para Becados */}
                        <div>
                            <button
                                onClick={() => setShowingBecadosMobile(!showingBecadosMobile)}
                                className={`flex w-full items-center justify-between py-2 pe-4 ps-3 border-l-4 text-start text-base font-medium transition duration-150 ease-in-out ${
                                    isBecadosActive
                                        ? 'border-indigo-400 text-indigo-700 bg-indigo-50/50 dark:border-indigo-600 dark:text-indigo-300 dark:bg-indigo-900/20'
                                        : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700/50'
                                }`}
                            >
                                <span>Becados</span>
                                <svg
                                    className={`h-4 w-4 transform transition-transform duration-200 ${
                                        showingBecadosMobile ? 'rotate-180' : ''
                                    }`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {showingBecadosMobile && (
                                <div className="ps-4 space-y-1 bg-gray-50/50 dark:bg-gray-800/50 py-1">
                                    <ResponsiveNavLink
                                        href={route('becados.index')}
                                        active={route().current('becados.*')}
                                    >
                                        Información General
                                    </ResponsiveNavLink>
                                    <ResponsiveNavLink
                                        href={route('documentos-ciclo.index')}
                                        active={route().current('documentos-ciclo.*')}
                                    >
                                        Control de Documentación
                                    </ResponsiveNavLink>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="border-t border-gray-200/80 pb-1 pt-4 dark:border-gray-700">
                        <div className="px-4">
                            <div className="text-base font-medium text-gray-800 dark:text-gray-200">
                                {user.name}
                            </div>
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                {user.email}
                            </div>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')}>
                                Perfil
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route('logout')}
                                as="button"
                            >
                                Cerrar sesión
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Cabecera del Layout */}
            {header && (
                <header className="border-b border-gray-200/60 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-800/60">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}
