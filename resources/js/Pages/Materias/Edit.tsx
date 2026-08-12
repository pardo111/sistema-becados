import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormWithIllustration from '@/Components/FormWithIlustration';
import MateriaForm from './MateriaForm';
import type { MateriaFormData } from '@/types/MateriaFormData';
import editIllustration from '@/assets/edit.svg';
import type { Materia } from '@/types/Materias';
import type { Carrera } from '@/types/Carreras';

interface EditProps {
    materia: Materia;
    carreras: Carrera[];
}

export default function Edit({ materia, carreras }: EditProps) {
    const { data, setData, put, processing, errors } = useForm<MateriaFormData>({
        nombre: materia.nombre,
        carrera_id: String(materia.carrera_id),
        estado: materia.estado,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        console.log(data);
        put(route('materias.update', materia.id), {
            onSuccess: () => toast.success('Materia actualizada correctamente.'),
            onError: (e) => console.log(e),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Editar Materia" />

            <FormWithIllustration
                title={`Editar Materia: ${materia.nombre}`}
                imageSrc={editIllustration}
                imageAlt="Ilustración de edición de materia"
            >
                <MateriaForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    carreras={carreras}
                    onSubmit={submit}
                    submitLabel="Actualizar"
                />
            </FormWithIllustration>
        </AuthenticatedLayout>
    );
}
