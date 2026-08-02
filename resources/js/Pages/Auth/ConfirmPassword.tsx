import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';
import confirmImg from '@/assets/confirm.svg'; // Puedes reemplazar la imagen por confirm.svg si tienes una específica

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Confirmar contraseña" />

            <div className="min-h-screen bg-gray-800 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-6xl">
                    <div className="overflow-hidden rounded-3xl border border-gray-700 bg-gray-900 shadow-2xl">

                        <div className="grid grid-cols-1 lg:grid-cols-2">

                            {/* Imagen / Iluminación lateral */}
                            <div className="hidden lg:flex items-center justify-center bg-gray-800/40 p-12">
                                <img
                                    src={confirmImg}
                                    alt="Confirmar contraseña"
                                    className="w-full max-w-md object-contain"
                                />
                            </div>

                            {/* Formulario */}
                            <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
                                <div className="w-full max-w-md">

                                    <div className="mb-8 text-center lg:text-left">
                                        <h1 className="text-3xl font-bold text-gray-100">
                                            Área segura
                                        </h1>

                                        <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                                            Esta es un área segura de la aplicación. Por favor, confirma tu contraseña antes de continuar.
                                        </p>
                                    </div>

                                    <form onSubmit={submit} className="space-y-5">

                                        <div>
                                            <InputLabel
                                                htmlFor="password"
                                                value="Contraseña"
                                                className="mb-2 text-gray-300"
                                            />

                                            <TextInput
                                                id="password"
                                                type="password"
                                                name="password"
                                                value={data.password}
                                                isFocused={true}
                                                required
                                                onChange={(e) => setData('password', e.target.value)}
                                                placeholder="••••••••"
                                                className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                            />

                                            <InputError message={errors.password} className="mt-2" />
                                        </div>

                                        <PrimaryButton
                                            className="mt-2 w-full justify-center rounded-xl bg-indigo-600 py-3 text-base font-semibold transition hover:bg-indigo-500"
                                            disabled={processing}
                                        >
                                            Confirmar contraseña
                                        </PrimaryButton>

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
