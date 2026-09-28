interface Props {
    acumuladas: number;
    requeridas: number;
}

export default function HorasProgressBar({ acumuladas, requeridas }: Props) {
    const porcentaje = requeridas > 0 ? Math.min((acumuladas / requeridas) * 100, 100) : 0;
    const completo = acumuladas >= requeridas;

    return (
        <div>
            <div className="flex justify-between items-center mb-1.5">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Horas de servicio
                </span>
                <span className={`text-sm font-semibold ${completo ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-gray-100'}`}>
                    {acumuladas} / {requeridas} h
                </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all ${completo ? 'bg-green-500' : 'bg-indigo-500'}`}
                    style={{ width: `${porcentaje}%` }}
                />
            </div>
        </div>
    );
}
