import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import MateriaForm from './MateriaForm';
import type { MateriaFormData } from '@/types/MateriaFormData';
import createIllustration from '@/assets/create.svg';

interface Carrera {
    id: number;
    nombre: string;
}

interface CreateProps {
    carreras: Carrera[];
}

export default function Create({ carreras }: CreateProps) {
    const { data, setData, post, processing, errors } = useForm<MateriaFormData>({
        nombre: '',
        carrera_id: '',
        estado: true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('materias.store'), {
            onSuccess: () => toast.success('Materia creada correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Nueva Materia" />

            <FormWithIllustration
                title="Registrar Materia"
                imageSrc={createIllustration}
                imageAlt="Ilustración de registro de materia"
            >
                <MateriaForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    carreras={carreras}
                    onSubmit={submit}
                    submitLabel="Guardar"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
