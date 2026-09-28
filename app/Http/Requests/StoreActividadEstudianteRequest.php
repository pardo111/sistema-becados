<?php

namespace App\Http\Requests;

use App\Models\ActividadEstudiante;
use Illuminate\Foundation\Http\FormRequest;

class StoreActividadEstudianteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'actividad_id' => ['nullable', 'integer', 'exists:actividades,id', 'required_without:nueva_actividad'],
            'nueva_actividad' => ['nullable', 'string', 'max:30', 'required_without:actividad_id'],
            'horas' => ['required', 'integer', 'min:1', 'max:127'],
            'fecha_realizo' => ['required', 'date', 'before_or_equal:today'],
            'comprobante' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf,xlsx,xls', 'max:5120'],
        ];
    }

    public function messages(): array
    {
        return [
            'actividad_id.required_without' => 'Selecciona una actividad o escribe una nueva.',
            'nueva_actividad.required_without' => 'Selecciona una actividad o escribe una nueva.',
            'comprobante.required' => 'Debes adjuntar un comprobante.',
            'comprobante.mimes' => 'Formatos permitidos: JPG, PNG, WEBP, PDF, XLSX, XLS.',
            'comprobante.max' => 'El archivo no debe superar los 5MB.',
        ];
    }

    /**
     * Determina el tipo de comprobante según la extensión del archivo subido.
     */
    public function tipoComprobante(): string
    {
        $ext = strtolower($this->file('comprobante')->getClientOriginalExtension());

        return match (true) {
            in_array($ext, ['jpg', 'jpeg', 'png', 'webp']) => 'imagen',
            $ext === 'pdf' => 'pdf',
            in_array($ext, ['xlsx', 'xls']) => 'excel',
            default => 'imagen',
        };
    }

    public function calcularCiclo(): string
    {
        return ActividadEstudiante::calcularCiclo(new \DateTime($this->fecha_realizo));
    }
}
