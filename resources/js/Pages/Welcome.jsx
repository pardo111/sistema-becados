import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, universityName }) {
    const appUniversityName = universityName || import.meta.env.VITE_UNIVERSITY_NAME || 'Universidad';

    return (
        <>
            <Head title={`Sistema de Becados - ${appUniversityName}`} />

            <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col justify-between">



                {/* Contenido Principal de Bienvenida */}
                <main className="flex-1 flex items-center justify-center p-6">
                    <div className="max-w-2xl text-center space-y-6">
                        <span className="inline-flex items-center gap-x-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                            Portal Académico de Becas
                        </span>

                        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                            Gestión de Becas Universitarias
                        </h2>

                        <p className="text-lg text-gray-600 dark:text-zinc-400 leading-relaxed">
                            Bienvenido al portal oficial del Sistema de Becados de la{' '}
                            <strong className="text-gray-900 dark:text-white font-semibold">
                                {appUniversityName}
                            </strong>
                            . Accede para gestionar solicitudes, consultar el estado de tu beca y estar al día con las convocatorias.
                        </p>

                        {!auth.user && (
                            <div className="pt-4 flex justify-center gap-4">
                                <Link
                                    href={route('login')}
                                    className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-md transition hover:bg-indigo-500"
                                >
                                    Ingresar al Sistema
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-lg border border-gray-300 dark:border-zinc-700 px-6 py-3 text-base font-semibold text-gray-700 dark:text-zinc-200 transition hover:bg-gray-50 dark:hover:bg-zinc-900"
                                >
                                    Crear una cuenta
                                </Link>
                            </div>
                        )}
                    </div>
                </main>

            </div>
        </>
    );
}
