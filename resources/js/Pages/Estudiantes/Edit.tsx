import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import { MdArrowBack } from 'react-icons/md';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Carrera } from '@/types/Carreras';
import { Estudiante } from '@/types/Estudiante';
import EstudianteForm, { EstudianteFormData } from './EstudianteForm';

interface Props {
    estudiante: Estudiante;
    carreras: Carrera[];
}

export default function Edit({ estudiante, carreras }: Props) {
    const { data, setData, put, processing, errors } = useForm<EstudianteFormData>({
        nombres: estudiante.nombres,
        apellidos: estudiante.apellidos,
        email: estudiante.email,
        telefono: estudiante.telefono ?? '',
        direccion: estudiante.direccion ?? '',
        fecha_nacimiento: estudiante.fecha_nacimiento.slice(0, 10),
        carrera_id: String(estudiante.carrera_id),
        tipo_beca: estudiante.tipo_beca,
        ano_inicio_beca: String(estudiante.ano_inicio_beca),
        estado: estudiante.estado,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('estudiantes.update', estudiante.id), {
            onSuccess: () => toast.success('Estudiante actualizado correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Editar estudiante" />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Link
                            href={route('estudiantes.index')}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            title="Volver"
                        >
                            <MdArrowBack className="h-5 w-5" />
                        </Link>
                        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                            Editar estudiante: {estudiante.nombres} {estudiante.apellidos}
                        </h1>
                    </div>

                    <EstudianteForm
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        carreras={carreras}
                        onSubmit={submit}
                        submitLabel="Actualizar estudiante"
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
