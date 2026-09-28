<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

class GeminiService
{
    protected string $apiKey;
    protected string $model;

    public function __construct()
    {
        $this->apiKey = config('services.gemini.api_key');
        $this->model = config('services.gemini.model');
    }

    /**
     * Analiza una imagen de un documento de "horas de actividad"
     * y extrae los datos estructurados usando Gemini.
     *
     * @return array{
     *     nombre_estudiante: ?string,
     *     total_horas: ?float,
     *     actividades: array<int, array{descripcion: string, horas: float, fecha: ?string}>,
     *     confianza: string
     * }
     */
    public function analizarHorasActividad(UploadedFile $imagen): array
    {
        $base64Image = base64_encode(file_get_contents($imagen->getRealPath()));
        $mimeType = $imagen->getMimeType();

        $prompt = <<<PROMPT
        Analiza esta imagen de un documento/certificado de horas de actividad estudiantil.
        Extrae la siguiente información y responde ÚNICAMENTE con un JSON válido, sin texto adicional, sin markdown, sin backticks:

        {
          "nombre_estudiante": "nombre completo si aparece, o null",
          "total_horas": número decimal del total de horas acumuladas (o null si no se puede determinar),
          "actividades": [
            {"descripcion": "texto breve de la actividad", "horas": número decimal, "fecha": "YYYY-MM-DD o null"}
          ],
          "confianza": "alta" | "media" | "baja"
        }

        Si el documento no es legible o no corresponde a un registro de horas, responde:
        {"nombre_estudiante": null, "total_horas": null, "actividades": [], "confianza": "baja"}
        PROMPT;

        $response = Http::timeout(30)->post(
            "https://generativelanguage.googleapis.com/v1beta/models/{$this->model}:generateContent?key={$this->apiKey}",
            [
                'contents' => [
                    [
                        'parts' => [
                            ['text' => $prompt],
                            [
                                'inline_data' => [
                                    'mime_type' => $mimeType,
                                    'data' => $base64Image,
                                ],
                            ],
                        ],
                    ],
                ],
                'generationConfig' => [
                    'temperature' => 0.1, // Baja temperatura = respuestas más consistentes/deterministas
                    'responseMimeType' => 'application/json',
                ],
            ]
        );

        if ($response->failed()) {
            Log::error('Error en Gemini API', ['response' => $response->json()]);
            throw new RuntimeException('No se pudo analizar la imagen. Intenta de nuevo.');
        }

        $data = $response->json();
        $textoRespuesta = $data['candidates'][0]['content']['parts'][0]['text'] ?? null;

        if (! $textoRespuesta) {
            throw new RuntimeException('Gemini no devolvió una respuesta válida.');
        }

        $resultado = json_decode($textoRespuesta, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            Log::error('JSON inválido de Gemini', ['raw' => $textoRespuesta]);
            throw new RuntimeException('No se pudo interpretar el resultado del análisis.');
        }

        return $resultado;
    }
}
