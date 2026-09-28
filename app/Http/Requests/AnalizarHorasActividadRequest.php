<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AnalizarHorasActividadRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'imagen' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ];
    }

    public function messages(): array
    {
        return [
            'imagen.required' => 'Debes subir una imagen del documento.',
            'imagen.image' => 'El archivo debe ser una imagen.',
            'imagen.mimes' => 'Formatos permitidos: JPG, PNG, WEBP.',
            'imagen.max' => 'La imagen no debe superar los 5MB.',
        ];
    }
}
