import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import registerImg from '@/assets/register.svg';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

  return (
    <>
        <Head title="Registro" />

        <div className="min-h-screen bg-gray-800 flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-6xl">
                <div className="overflow-hidden rounded-3xl border border-gray-700 bg-gray-900 shadow-2xl">

                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* Imagen */}
                        <div className="hidden lg:flex items-center justify-center bg-gray-800/40 p-12">
                            <img
                                src={registerImg}
                                alt="Registro"
                                className="w-full max-w-md object-contain"
                            />
                        </div>

                        {/* Formulario */}
                        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
                            <div className="w-full max-w-md">

                                <div className="mb-8 text-center lg:text-left">
                                    <h1 className="text-3xl font-bold text-gray-100">
                                        Crear una cuenta
                                    </h1>

                                    <p className="mt-2 text-gray-400">
                                        Completa la información para comenzar.
                                    </p>
                                </div>

                                <form onSubmit={submit} className="space-y-5">

                                    <div>
                                        <InputLabel
                                            htmlFor="name"
                                            value="Nombre completo"
                                            className="mb-2 text-gray-300"
                                        />

                                        <TextInput
                                            id="name"
                                            name="name"
                                            value={data.name}
                                            autoComplete="name"
                                            isFocused
                                            required
                                            onChange={(e) =>
                                                setData("name", e.target.value)
                                            }
                                            className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                        />

                                        <InputError
                                            message={errors.name}
                                            className="mt-2"
                                        />
                                    </div>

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
                                            autoComplete="username"
                                            required
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                        />

                                        <InputError
                                            message={errors.email}
                                            className="mt-2"
                                        />
                                    </div>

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
                                            autoComplete="new-password"
                                            required
                                            onChange={(e) =>
                                                setData(
                                                    "password",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                        />

                                        <InputError
                                            message={errors.password}
                                            className="mt-2"
                                        />
                                    </div>

                                    <div>
                                        <InputLabel
                                            htmlFor="password_confirmation"
                                            value="Confirmar contraseña"
                                            className="mb-2 text-gray-300"
                                        />

                                        <TextInput
                                            id="password_confirmation"
                                            type="password"
                                            name="password_confirmation"
                                            value={data.password_confirmation}
                                            autoComplete="new-password"
                                            required
                                            onChange={(e) =>
                                                setData(
                                                    "password_confirmation",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                        />

                                        <InputError
                                            message={
                                                errors.password_confirmation
                                            }
                                            className="mt-2"
                                        />
                                    </div>

                                    <PrimaryButton
                                        className="mt-2 w-full justify-center rounded-xl bg-indigo-600 py-3 text-base font-semibold transition hover:bg-indigo-500"
                                        disabled={processing}
                                    >
                                        Registrarse
                                    </PrimaryButton>

                                    <div className="pt-2 text-center">
                                        <Link
                                            href={route("login")}
                                            className="text-sm text-gray-400 transition hover:text-white"
                                        >
                                            ¿Ya tienes una cuenta?{" "}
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
