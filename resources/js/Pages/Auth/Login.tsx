import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';

import loginImg from '@/assets/login.svg';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Inicia Sesión" />

            <div className="min-h-screen w-full bg-white dark:bg-gray-800 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 z-10">
                    {/* Bloque de la Ilustración */}
                    <div className="w-full lg:w-7/12 flex items-center justify-center lg:pr-8">
                        <div className="max-w-md md:max-w-xl lg:max-w-2xl w-full bg-black/25 dark:bg-white/20 rounded-lg p-4 md:p-6 lg:p-8 shadow-lg">
                            <img
                                src={loginImg}
                                alt="Ilustración de Inicio de Sesión"
                                className="w-full h-auto object-contain max-h-100 lg:max-h-full hidden lg:block"
                            />
                        </div>
                    </div>

                    {/* Bloque del Formulario */}
                    <div className="w-full lg:w-5/12 max-w-md lg:max-w-xl relative mt-4 lg:mt-0">
                        <svg
                            viewBox="0 0 91 91"
                            className="hidden md:block absolute top-0 left-0 z-0 w-24 h-24 lg:w-32 lg:h-32 -mt-8 -ml-8 lg:-mt-12 lg:-ml-12 text-yellow-300 fill-current"
                        >
                            <g stroke="none" strokeWidth="1" fillRule="evenodd">
                                <g fillRule="nonzero">
                                    <g><circle cx="3.261" cy="3.445" r="2.72" /><circle cx="15.296" cy="3.445" r="2.719" /><circle cx="27.333" cy="3.445" r="2.72" /><circle cx="39.369" cy="3.445" r="2.72" /><circle cx="51.405" cy="3.445" r="2.72" /><circle cx="63.441" cy="3.445" r="2.72" /><circle cx="75.479" cy="3.445" r="2.72" /><circle cx="87.514" cy="3.445" r="2.719" /></g>
                                </g>
                            </g>
                        </svg>

                        <div className="w-full relative z-10 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-2xl rounded-xl border border-gray-100 dark:border-zinc-800">
                            <h2 className="w-full text-2xl sm:text-3xl font-bold text-center text-gray-800 dark:text-white tracking-tight mb-6">
                                Inicia Sesión en tu cuenta
                            </h2>

                            {status && (
                                <div className="mb-4 text-sm font-medium text-green-600 dark:text-green-400 text-center">
                                    {status}
                                </div>
                            )}

                            {/* Botón de Google */}
                            <a
                                href={route('auth.google.redirect')}
                                className="w-full flex items-center justify-center gap-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors shadow-sm"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                Continuar con Google
                            </a>

                            <div className="flex items-center gap-3 my-5">
                                <div className="flex-1 h-px bg-gray-200 dark:bg-zinc-700" />
                                <span className="text-xs text-gray-400 dark:text-gray-500">o con tu correo</span>
                                <div className="flex-1 h-px bg-gray-200 dark:bg-zinc-700" />
                            </div>

                            <form onSubmit={submit} className="space-y-4">
                                <div>
                                    <InputLabel htmlFor="email" value="Correo Electrónico" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-1 block w-full"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="password" value="Contraseña" />
                                    <div className="relative mt-1">
                                        <TextInput
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={data.password}
                                            className="block w-full pr-10"
                                            autoComplete="current-password"
                                            onChange={(e) => setData('password', e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
                                            tabIndex={-1}
                                            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                        >
                                            {showPassword ? (
                                                <MdVisibilityOff className="h-5 w-5" />
                                            ) : (
                                                <MdVisibility className="h-5 w-5" />
                                            )}
                                        </button>
                                    </div>
                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Link>
                                    )}
                                </div>

                                <div className="pt-2">
                                    <PrimaryButton
                                        className="w-full justify-center py-3 text-base font-semibold"
                                        disabled={processing}
                                    >
                                        Iniciar Sesión
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>

                        <svg
                            viewBox="0 0 91 91"
                            className="hidden md:block absolute bottom-0 right-0 z-0 w-24 h-24 lg:w-32 lg:h-32 -mb-8 -mr-8 lg:-mb-12 lg:-mr-12 text-indigo-500 fill-current"
                        >
                            <g stroke="none" strokeWidth="1" fillRule="evenodd">
                                <g fillRule="nonzero">
                                    <g><circle cx="3.261" cy="3.445" r="2.72" /><circle cx="15.296" cy="3.445" r="2.719" /><circle cx="27.333" cy="3.445" r="2.72" /><circle cx="39.369" cy="3.445" r="2.72" /><circle cx="51.405" cy="3.445" r="2.72" /><circle cx="63.441" cy="3.445" r="2.72" /><circle cx="75.479" cy="3.445" r="2.72" /><circle cx="87.514" cy="3.445" r="2.719" /></g>
                                </g>
                            </g>
                        </svg>
                    </div>
                </div>
            </div>
        </>
    );
}
