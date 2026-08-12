import { ReactNode } from 'react';

interface Props {
    title: string;
    imageSrc: string;
    imageAlt: string;
    children: ReactNode;
}

/**
 * Layout de dos columnas para formularios: contenido a la izquierda,
 * imagen ilustrativa a la derecha. La imagen se oculta en móvil/tablet
 * (breakpoint < lg) para no restar espacio útil al formulario.
 */
export default function FormWithIllustration({ title, imageSrc, imageAlt, children }: Props) {
    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden border border-transparent dark:border-gray-700">
                {/* Columna del formulario */}
                <div className="p-6 sm:p-8">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                        {title}
                    </h2>
                    {children}
                </div>

                {/* Columna de la imagen — oculta en pantallas pequeñas */}
                <div className="hidden lg:flex items-center justify-center bg-indigo-50 dark:bg-gray-900/50 p-8">
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        className="max-w-full max-h-96 object-contain"
                    />
                </div>
            </div>
        </div>
    );
}
