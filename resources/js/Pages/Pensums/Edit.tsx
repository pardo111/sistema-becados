import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import PensumForm from './PensumForm';
import type { PensumFormData } from '@/types/PensumFormData';
import editIllustration from '@/assets/edit.svg';

interface Pensum {
    id: number;
    ano_plan: number;
    estado: boolean;
}

interface EditProps {
    pensum: Pensum;
}

export default function Edit({ pensum }: EditProps) {
    const { data, setData, put, processing, errors } = useForm<PensumFormData>({
        ano_plan: pensum.ano_plan,
        estado: pensum.estado,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('pensums.update', pensum.id), {
            onSuccess: () => toast.success('Pensum actualizado correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Editar Pensum" />

            <FormWithIllustration
                title={`Editar Pensum: ${pensum.ano_plan}`}
                imageSrc={editIllustration}
                imageAlt="Ilustración de edición de pensum"
            >
                <PensumForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    onSubmit={submit}
                    submitLabel="Actualizar"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
