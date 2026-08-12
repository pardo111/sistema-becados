import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import FacultadForm from './FacultadForm';
import type { FacultadFormData } from '@/types/FacultadFormData';
import editIllustration from '@/assets/edit.svg';
import type { Facultad } from '@/types/Facultad';

interface EditProps {
    facultad: Facultad;
}

export default function Edit({ facultad }: EditProps) {
    const { data, setData, put, processing, errors } = useForm<FacultadFormData>({
        facultad: facultad.facultad,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('facultades.update', facultad.id), {
            onSuccess: () => toast.success('Facultad actualizada correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Editar Facultad" />

            <FormWithIllustration
                title={`Editar Facultad: ${facultad.facultad}`}
                imageSrc={editIllustration}
                imageAlt="Ilustración de edición de facultad"
            >
                <FacultadForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    onSubmit={submit}
                    submitLabel="Actualizar Facultad"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
