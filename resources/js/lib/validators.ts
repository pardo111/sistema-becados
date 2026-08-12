export const validators = {
    email: (value: string): boolean => {
        // Regex estándar RFC 5322 simplificado
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    },

    telefono: (value: string): boolean => {
        // Acepta solo dígitos, guiones y espacios; mínimo 7 dígitos numéricos
        const digitsOnly = value.replace(/\D/g, '');
        return digitsOnly.length >= 7 && digitsOnly.length <= 15;
    },

    soloLetras: (value: string): boolean => {
        // Letras (incluye acentos y ñ) y espacios
        return /^[A-Za-zÀ-ÿ\s]+$/.test(value);
    },

    fechaNacimiento: (value: string): boolean => {
        const fecha = new Date(value);
        const hoy = new Date();
        const edadMinima = new Date(hoy.getFullYear() - 17, hoy.getMonth(), hoy.getDate());
        return fecha instanceof Date && !isNaN(fecha.getTime()) && fecha <= edadMinima;
    },
};

/**
 * Bloquea símbolos, emojis y números en tiempo real,
 * permitiendo solo letras (con acentos/ñ) y espacios.
 */
export function onlyLettersInputHandler(value: string): string {
    return value.replace(/[^A-Za-zÀ-ÿ\s]/g, '');
}

/**
 * Bloquea la entrada de caracteres no numéricos en tiempo real
 * (para el input de teléfono), permitiendo solo dígitos.
 */
export function onlyDigitsInputHandler(
    value: string,
    maxLength: number
): string {
    return value.replace(/\D/g, '').slice(0, maxLength);
}
