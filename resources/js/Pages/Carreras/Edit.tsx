import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import CarreraForm from './CarreraForm';
import type { Pensum } from '@/types/Pensum';
import type { CarreraFormData } from '@/types/CarreraFormData';
import editIllustration from '@/assets/edit.svg';

interface FacultadItem {
    id: number;
    facultad: string;
}

interface Carrera {
    id: number;
    nombre: string;
    facultad_id: number;
    pensum_id: number | null;
    estado: boolean;
}

interface EditProps {
    carrera: Carrera;
    pensums: Pensum[];
    facultades: FacultadItem[];
}

export default function Edit({ carrera, pensums, facultades = [] }: EditProps) {
    const { data, setData, put, processing, errors } = useForm<CarreraFormData>({
        nombre: carrera.nombre,
        facultad_id: String(carrera.facultad_id),
        pensum_id: carrera.pensum_id ? String(carrera.pensum_id) : '',
        estado: carrera.estado,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('carreras.update', carrera.id), {
            onSuccess: () => toast.success('Carrera actualizada correctamente.'),
            onError: () => toast.error('Revisa los campos del formulario.'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Editar Carrera" />

            <FormWithIllustration
                title={`Editar Carrera: ${carrera.nombre}`}
                imageSrc={editIllustration}
                imageAlt="Ilustración de edición de carrera"
            >
                <CarreraForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    facultades={facultades}
                    pensums={pensums}
                    onSubmit={submit}
                    submitLabel="Actualizar"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
