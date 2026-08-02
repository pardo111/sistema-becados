import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';
import verifyImg from '@/assets/verify.svg';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <>
            <Head title="Verificación de correo" />

            <div className="min-h-screen bg-gray-800 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-6xl">
                    <div className="overflow-hidden rounded-3xl border border-gray-700 bg-gray-900 shadow-2xl">

                        <div className="grid grid-cols-1 lg:grid-cols-2">

                            {/* Imagen lateral */}
                            <div className="hidden lg:flex items-center justify-center bg-gray-800/40 p-12">
                                <img
                                    src={verifyImg}
                                    alt="Verificar correo electrónico"
                                    className="w-full max-w-md object-contain"
                                />
                            </div>

                            {/* Formulario / Contenido */}
                            <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
                                <div className="w-full max-w-md">

                                    <div className="mb-8 text-center lg:text-left">
                                        <h1 className="text-3xl font-bold text-gray-100">
                                            Verifica tu correo
                                        </h1>

                                        <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                                            ¡Gracias por registrarte! Antes de comenzar, ¿podrías verificar tu dirección de correo electrónico haciendo clic en el enlace que te acabamos de enviar? Si no lo recibiste, con gusto te enviaremos otro.
                                        </p>
                                    </div>

                                    {/* Mensaje de estado (enlace reenviado) */}
                                    {status === 'verification-link-sent' && (
                                        <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm font-medium text-green-400">
                                            Se ha enviado un nuevo enlace de verificación a la dirección de correo electrónico que proporcionaste durante el registro.
                                        </div>
                                    )}

                                    <form onSubmit={submit} className="space-y-5">

                                        <PrimaryButton
                                            className="w-full justify-center rounded-xl bg-indigo-600 py-3 text-base font-semibold transition hover:bg-indigo-500"
                                            disabled={processing}
                                        >
                                            Reenviar correo de verificación
                                        </PrimaryButton>

                                        <div className="pt-2 text-center">
                                            <Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                className="text-sm text-gray-400 transition hover:text-white underline decoration-gray-600 underline-offset-4 hover:decoration-gray-300"
                                            >
                                                Cerrar sesión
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
