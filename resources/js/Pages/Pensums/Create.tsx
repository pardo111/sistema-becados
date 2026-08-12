import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import PensumForm from './PensumForm';
import type { PensumFormData } from '@/types/PensumFormData';
import createIllustration from '@/assets/create.svg';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<PensumFormData>({
        ano_plan: new Date().getFullYear(),
        estado: true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('pensums.store'), {
            onSuccess: () => toast.success('Pensum creado correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Crear Pensum" />

            <FormWithIllustration
                title="Nuevo Pensum"
                imageSrc={createIllustration}
                imageAlt="Ilustración de registro de pensum"
            >
                <PensumForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    onSubmit={submit}
                    submitLabel="Guardar"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
