import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import FacultadForm from './FacultadForm';
import type { FacultadFormData } from '@/types/FacultadFormData';
import createIllustration from '@/assets/create.svg';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<FacultadFormData>({
        facultad: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('facultades.store'), {
            onSuccess: () => toast.success('Facultad creada correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Crear Facultad" />

            <FormWithIllustration
                title="Crear Nueva Facultad"
                imageSrc={createIllustration}
                imageAlt="Ilustración de registro de facultad"
            >
                <FacultadForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    onSubmit={submit}
                    submitLabel="Guardar Facultad"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
