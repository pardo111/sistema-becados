import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { MdUploadFile, MdCheckCircle, MdWarning, MdAutorenew } from 'react-icons/md';
import type { ResultadoAnalisisHoras } from '@/types/AnalisisHoras';

interface Props {
    estudianteId: number;
    onDataExtraida?: (data: ResultadoAnalisisHoras) => void;
}

const confianzaConfig = {
    alta: { color: 'text-green-600 dark:text-green-400', label: 'Alta confianza' },
    media: { color: 'text-yellow-600 dark:text-yellow-400', label: 'Confianza media — revisa los datos' },
    baja: { color: 'text-red-600 dark:text-red-400', label: 'Baja confianza — verifica manualmente' },
};

export default function AnalizadorHorasActividad({ estudianteId, onDataExtraida }: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [analizando, setAnalizando] = useState(false);
    const [resultado, setResultado] = useState<ResultadoAnalisisHoras | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setPreview(URL.createObjectURL(file));
        setResultado(null);
        setAnalizando(true);

        const formData = new FormData();
        formData.append('imagen', file);

        try {
            const response = await fetch(route('estudiantes.analizar-horas', estudianteId), {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '',
                    Accept: 'application/json',
                },
            });

            const json = await response.json();

            if (!json.success) {
                toast.error(json.message ?? 'No se pudo analizar la imagen.');
                return;
            }

            setResultado(json.data);
            onDataExtraida?.(json.data);
            toast.success('Imagen analizada correctamente. Revisa los datos extraídos.');
        } catch {
            toast.error('Ocurrió un error de conexión al analizar la imagen.');
        } finally {
            setAnalizando(false);
        }
    };

    return (
        <div className="rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Analizar documento de horas de actividad (IA)
            </h4>

            <div className="flex flex-col sm:flex-row gap-4">
                {/* Zona de subida */}
                <div className="flex-1">
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        disabled={analizando}
                        className="w-full flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-6 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors disabled:opacity-50"
                    >
                        {analizando ? (
                            <MdAutorenew className="h-8 w-8 text-indigo-500 animate-spin" />
                        ) : (
                            <MdUploadFile className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                        )}
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                            {analizando ? 'Analizando con IA...' : 'Sube una foto del documento'}
                        </span>
                    </button>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileSelect}
                        className="hidden"
                    />
                </div>

                {/* Preview */}
                {preview && (
                    <div className="w-full sm:w-32 shrink-0">
                        <img
                            src={preview}
                            alt="Documento subido"
                            className="w-full h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                        />
                    </div>
                )}
            </div>

            {/* Resultado */}
            {resultado && (
                <div className="mt-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-4">
                    <div className={`flex items-center gap-2 text-xs font-medium ${confianzaConfig[resultado.confianza].color}`}>
                        {resultado.confianza === 'alta' ? (
                            <MdCheckCircle className="h-4 w-4" />
                        ) : (
                            <MdWarning className="h-4 w-4" />
                        )}
                        {confianzaConfig[resultado.confianza].label}
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Estudiante detectado</p>
                            <p className="font-medium text-gray-900 dark:text-gray-100">
                                {resultado.nombre_estudiante ?? 'No detectado'}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Total de horas</p>
                            <p className="font-medium text-gray-900 dark:text-gray-100">
                                {resultado.total_horas ?? 'No detectado'}
                            </p>
                        </div>
                    </div>

                    {resultado.actividades.length > 0 && (
                        <div className="space-y-1.5">
                            <p className="text-xs text-gray-500 dark:text-gray-400">Actividades detectadas</p>
                            {resultado.actividades.map((act, i) => (
                                <div
                                    key={i}
                                    className="flex justify-between text-xs bg-gray-50 dark:bg-gray-900/50 rounded-md px-3 py-2"
                                >
                                    <span className="text-gray-700 dark:text-gray-300">{act.descripcion}</span>
                                    <span className="font-medium text-gray-900 dark:text-gray-100">
                                        {act.horas}h
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
