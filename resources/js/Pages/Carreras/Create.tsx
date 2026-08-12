import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import CarreraForm from './CarreraForm';
import type { Pensum } from '@/types/Pensum';
import type { CarreraFormData } from '@/types/CarreraFormData';
import createIllustration from '@/assets/create.svg';

interface FacultadItem {
    id: number;
    facultad: string;
}

interface CreateProps {
    pensums: Pensum[];
    facultades: FacultadItem[];
}

export default function Create({ pensums, facultades = [] }: CreateProps) {
    const { data, setData, post, processing, errors } = useForm<CarreraFormData>({
        nombre: '',
        facultad_id: '',
        pensum_id: '',
        estado: true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('carreras.store'), {
            onSuccess: () => toast.success('Carrera creada correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Nueva Carrera" />

            <FormWithIllustration
                title="Registrar Carrera"
                imageSrc={createIllustration}
                imageAlt="Ilustración de registro de carrera"
            >
                <CarreraForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    facultades={facultades}
                    pensums={pensums}
                    onSubmit={submit}
                    submitLabel="Guardar"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
