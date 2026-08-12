import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import { Carrera } from '@/types/Carreras';
import EstudianteForm, { EstudianteFormData } from './EstudianteForm';
import createIllustration from '@/assets/create.svg';

interface Props {
    carreras: Carrera[];
}

export default function Create({ carreras }: Props) {
    const { data, setData, post, processing, errors } = useForm<EstudianteFormData>({
        nombres: '',
        apellidos: '',
        email: '',
        telefono: '',
        direccion: '',
        fecha_nacimiento: '',
        carrera_id: '',
        tipo_beca: '',
        ano_inicio_beca: '',
        estado: true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('estudiantes.store'), {
            onSuccess: () => toast.success('Estudiante creado correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Nuevo estudiante" />

            <FormWithIllustration
                title="Nuevo estudiante"
                imageSrc={createIllustration}
                imageAlt="Ilustración de registro de estudiante"
            >
                <EstudianteForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    carreras={carreras}
                    onSubmit={submit}
                    submitLabel="Guardar estudiante"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
