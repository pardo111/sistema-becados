import { useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { toast } from 'sonner';
import { MdCameraAlt, MdPerson } from 'react-icons/md';

interface Props {
    estudianteId: number;
    fotoActual: string | null;
    nombreCompleto: string;
}

const AVATAR_SIZE = 128; // px, tamaño fijo y explícito

export default function ProfilePhotoUploader({ estudianteId, fotoActual, nombreCompleto }: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    const currentPhotoUrl = preview ?? (fotoActual ? `/storage/${fotoActual}` : null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setPreview(URL.createObjectURL(file));

        const formData = new FormData();
        formData.append('foto', file);

        setUploading(true);

        router.post(route('estudiantes.foto', estudianteId), formData, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Foto de perfil actualizada correctamente.');
                setUploading(false);
            },
            onError: (errors) => {
                toast.error(errors.foto ?? 'Ocurrió un error al subir la imagen.');
                setPreview(null);
                setUploading(false);
            },
        });
    };

    return (
        <div
            style={{ flexShrink: 0, width: AVATAR_SIZE }}
            className="flex flex-col items-center gap-3"
        >
            <div
                style={{
                    position: 'relative',
                    width: AVATAR_SIZE,
                    height: AVATAR_SIZE,
                    flexShrink: 0,
                }}
            >
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '9999px',
                        overflow: 'hidden',
                        backgroundColor: '#f3f4f6',
                        border: '4px solid white',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                    className="dark:bg-gray-700 dark:border-gray-800"
                >
                    {currentPhotoUrl ? (
                        <img
                            src={currentPhotoUrl}
                            alt={nombreCompleto}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block',
                            }}
                        />
                    ) : (
                        <MdPerson className="h-14 w-14 text-gray-400 dark:text-gray-500" />
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={uploading}
                    title="Cambiar foto de perfil"
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: 36,
                        height: 36,
                    }}
                    className="flex items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-md transition-colors disabled:opacity-50 border-2 border-white dark:border-gray-800"
                >
                    <MdCameraAlt className="h-4 w-4" />
                </button>

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileSelect}
                    className="hidden"
                />
            </div>

            {uploading && (
                <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    Subiendo imagen...
                </span>
            )}
        </div>
    );
}
