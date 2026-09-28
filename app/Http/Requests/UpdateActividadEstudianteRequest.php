<?php

namespace App\Http\Requests;

use App\Models\ActividadEstudiante;
use Illuminate\Foundation\Http\FormRequest;

class UpdateActividadEstudianteRequest extends FormRequest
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
            // El comprobante es opcional al editar: si no se sube uno nuevo, se conserva el existente.
            'comprobante' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf,xlsx,xls', 'max:5120'],
        ];
    }

    public function tipoComprobante(): ?string
    {
        if (! $this->hasFile('comprobante')) {
            return null;
        }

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
