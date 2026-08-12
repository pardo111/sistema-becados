import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface FlashProps {
    flash?: {
        success?: string;
        error?: string;
    };
    [key: string]: unknown;
}

/**
 * Escucha los mensajes flash de sesión (session()->with('success', ...))
 * y los muestra automáticamente como toast al llegar a cualquier página.
 */
export function useFlashToast() {
    const { flash } = usePage().props as FlashProps;

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);
}
