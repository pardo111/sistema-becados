import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import forgotImg from '@/assets/forgot.svg';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <>
            <Head title="Recuperar contraseña" />

            <div className="min-h-screen bg-gray-800 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-6xl">
                    <div className="overflow-hidden rounded-3xl border border-gray-700 bg-gray-900 shadow-2xl">

                        <div className="grid grid-cols-1 lg:grid-cols-2">

                            {/* Imagen */}
                            <div className="hidden lg:flex items-center justify-center bg-gray-800/40 p-12">
                                <img
                                    src={forgotImg}
                                    alt="Recuperar contraseña"
                                    className="w-full max-w-md object-contain"
                                />
                            </div>

                            {/* Formulario */}
                            <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
                                <div className="w-full max-w-md">

                                    <div className="mb-8 text-center lg:text-left">
                                        <h1 className="text-3xl font-bold text-gray-100">
                                            ¿Olvidaste tu contraseña?
                                        </h1>

                                        <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                                            No hay problema. Ingresa tu correo electrónico y te enviaremos un enlace para que puedas restablecerla.
                                        </p>
                                    </div>

                                    {/* Mensaje de estado (éxito de envío) */}
                                    {status && (
                                        <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm font-medium text-green-400">
                                            {status}
                                        </div>
                                    )}

                                    <form onSubmit={submit} className="space-y-5">

                                        <div>
                                            <InputLabel
                                                htmlFor="email"
                                                value="Correo electrónico"
                                                className="mb-2 text-gray-300"
                                            />

                                            <TextInput
                                                id="email"
                                                type="email"
                                                name="email"
                                                value={data.email}
                                                isFocused={true}
                                                required
                                                onChange={(e) => setData('email', e.target.value)}
                                                placeholder="tu@email.com"
                                                className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                            />

                                            <InputError message={errors.email} className="mt-2" />
                                        </div>

                                        <PrimaryButton
                                            className="mt-2 w-full justify-center rounded-xl bg-indigo-600 py-3 text-base font-semibold transition hover:bg-indigo-500"
                                            disabled={processing}
                                        >
                                            Enviar enlace de recuperación
                                        </PrimaryButton>

                                        <div className="pt-2 text-center">
                                            <Link
                                                href={route('login')}
                                                className="text-sm text-gray-400 transition hover:text-white"
                                            >
                                                ¿Recordaste tu contraseña?{' '}
                                                <span className="font-medium text-indigo-400">
                                                    Inicia sesión
                                                </span>
                                            </Link>
                                        </div>

                                    </form>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
