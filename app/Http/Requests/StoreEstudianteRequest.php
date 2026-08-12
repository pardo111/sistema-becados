<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEstudianteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombres' => ['required', 'string', 'max:30'],
            'apellidos' => ['required', 'string', 'max:30'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('estudiantes', 'email')->whereNull('deleted_at'),
            ],
            'telefono' => ['nullable', 'string', 'max:15'],
            'direccion' => ['nullable', 'string'],
            'fecha_nacimiento' => ['required', 'date', 'before:today'],
            'carrera_id' => ['required', 'integer', 'exists:carreras,id'],
            'tipo_beca' => ['required', Rule::in(['media', 'gobierno', 'total', 'otra institucion'])],
            'ano_inicio_beca' => ['required', 'integer', 'digits:4', 'min:2000'],
            'estado' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombres.required' => 'El campo nombres es obligatorio.',
            'apellidos.required' => 'El campo apellidos es obligatorio.',
            'email.unique' => 'Este correo ya está registrado.',
            'carrera_id.exists' => 'La carrera seleccionada no existe.',
            'tipo_beca.in' => 'El tipo de beca no es válido.',
        ];
    }
}
