<?php

namespace App\Http\Controllers;

use App\Services\GoogleDriveService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class GoogleDriveController extends Controller
{
    public function __construct(protected GoogleDriveService $drive)
    {
    }

    public function index(): Response
    {
        $estado = auth()->user()->googleToken
            ? $this->drive->verificarEstadoSincronizacion(auth()->user())
            : ['vinculado' => false, 'respaldo_existe' => false, 'al_dia' => false, 'ultima_sincronizacion' => null];

        return Inertia::render('Configuracion/SincronizacionDrive', [
            'estado' => $estado,
        ]);
    }

    public function redirect(): RedirectResponse
    {
        return redirect($this->drive->getAuthUrl());
    }

    public function callback(Request $request): RedirectResponse
    {
        try {
            $this->drive->handleCallback($request->get('code'), auth()->user());

            return redirect()
                ->route('drive.index')
                ->with('success', 'Cuenta de Google vinculada correctamente.');
        } catch (Throwable $e) {
            Log::error('Error en callback de Google Drive', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return redirect()
                ->route('drive.index')
                ->with('error', 'No se pudo vincular la cuenta: ' . $e->getMessage());
        }
    }

    public function subir(): JsonResponse
    {
        try {
            $this->drive->subirBaseDeDatos(auth()->user());

            return response()->json(['success' => true, 'message' => 'Base de datos respaldada en Drive correctamente.']);
        } catch (Throwable $e) {
            Log::error('Error al subir base de datos a Drive', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json(['success' => false, 'message' => $e->getMessage()], 422);
        }
    }

    public function descargar(): JsonResponse
    {
        try {
            $this->drive->descargarBaseDeDatos(auth()->user());

            return response()->json(['success' => true, 'message' => 'Base de datos reemplazada con la versión de Drive. Reinicia la aplicación.']);
        } catch (Throwable $e) {
            Log::error('Error al descargar base de datos de Drive', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json(['success' => false, 'message' => $e->getMessage()], 422);
        }
    }

    public function estado(): JsonResponse
    {
        $estado = $this->drive->verificarEstadoSincronizacion(auth()->user());

        return response()->json($estado);
    }
}
