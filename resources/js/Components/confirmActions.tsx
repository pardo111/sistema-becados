import { toast } from 'sonner';

interface ConfirmActionOptions {
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
}

/**
 * Muestra un toast de confirmación con botones "Confirmar" / "Cancelar".
 * Reemplaza el uso de window.confirm() en toda la aplicación.
 */
export function confirmAction({
    title,
    description,
    confirmLabel = '✅ Confirmar',
    cancelLabel = '✖️ Cancelar',
    onConfirm,
}: ConfirmActionOptions) {
    toast(title, {
        description,
        duration: 8000,
        action: {
            label: confirmLabel,
            onClick: onConfirm,
        },
        cancel: {
            label: cancelLabel,
            onClick: () => toast.dismiss(),
        },
    });
}

/**
 * Atajo específico para confirmar eliminaciones.
 */
export function confirmDelete(nombre: string, onConfirm: () => void) {
    confirmAction({
        title: '🗑️ ¿Eliminar registro?',
        description: `Estás a punto de eliminar a "${nombre}". Esta acción no se puede deshacer.`,
        confirmLabel: '🗑️ Sí, eliminar',
        cancelLabel: '✖️ Cancelar',
        onConfirm,
    });
}
