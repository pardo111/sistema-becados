import { useState } from 'react';

export type FieldStatus = 'idle' | 'valid' | 'invalid';

type ValidatorFn = (value: string) => boolean;

interface UseFieldValidationReturn {
    status: Record<string, FieldStatus>;
    validateField: (field: string, value: string, validator: ValidatorFn) => void;
    resetField: (field: string) => void;
}

/**
 * Maneja el estado visual (verde/rojo) de cada campo al hacer blur,
 * independiente de los errores de validación que devuelva el servidor.
 */
export function useFieldValidation(): UseFieldValidationReturn {
    const [status, setStatus] = useState<Record<string, FieldStatus>>({});

    const validateField = (field: string, value: string, validator: ValidatorFn) => {
        // Campo vacío: no mostramos verde ni rojo, dejamos que el required
        // del backend/frontend maneje ese caso al enviar el formulario.
        if (value.trim() === '') {
            setStatus((prev) => ({ ...prev, [field]: 'idle' }));
            return;
        }

        setStatus((prev) => ({
            ...prev,
            [field]: validator(value) ? 'valid' : 'invalid',
        }));
    };

    const resetField = (field: string) => {
        setStatus((prev) => ({ ...prev, [field]: 'idle' }));
    };

    return { status, validateField, resetField };
}
