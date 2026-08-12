import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import { Carrera } from '@/types/Carreras';
import { Estudiante } from '@/types/Estudiante';
import EstudianteForm, { EstudianteFormData } from './EstudianteForm';
import editIllustration from '@/assets/edit.svg';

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

            <FormWithIllustration
                title={`Editar estudiante: ${estudiante.nombres} ${estudiante.apellidos}`}
                imageSrc={editIllustration}
                imageAlt="Ilustración de edición de estudiante"
            >
                <EstudianteForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    carreras={carreras}
                    onSubmit={submit}
                    submitLabel="Actualizar estudiante"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
