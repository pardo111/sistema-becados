<?php

namespace App\Http\Controllers;

use App\Http\Requests\AnalizarHorasActividadRequest;
use App\Services\GeminiService;
use Illuminate\Http\JsonResponse;
use Throwable;

class AnalisisHorasController extends Controller
{
    public function __construct(protected GeminiService $gemini)
    {
    }

    public function analizar(AnalizarHorasActividadRequest $request): JsonResponse
    {
        try {
            $resultado = $this->gemini->analizarHorasActividad($request->file('imagen'));

            return response()->json([
                'success' => true,
                'data' => $resultado,
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }
}
