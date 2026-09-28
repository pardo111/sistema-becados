<?php

namespace App\Services;

use App\Models\GoogleToken;
use App\Models\User;
use Google\Client as GoogleClient;
use Google\Service\Drive as GoogleDrive;
use Google\Service\Drive\DriveFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class GoogleDriveService
{
    protected GoogleClient $client;

    public function __construct()
    {
        $this->client = new GoogleClient();
        $this->client->setClientId(config('services.google.client_id'));
        $this->client->setClientSecret(config('services.google.client_secret'));
        $this->client->setRedirectUri(config('services.google.redirect'));
        $this->client->addScope(GoogleDrive::DRIVE_FILE); // acceso solo a archivos creados por la app
        $this->client->setAccessType('offline'); // necesario para obtener refresh_token
        $this->client->setPrompt('consent'); // fuerza refresh_token en cada primera autorización
    }

    public function getAuthUrl(): string
    {
        return $this->client->createAuthUrl();
    }

    public function handleCallback(string $code, User $user): GoogleToken
    {
        $token = $this->client->fetchAccessTokenWithAuthCode($code);

        if (isset($token['error'])) {
            throw new RuntimeException('Error de autenticación con Google: ' . $token['error']);
        }

        return GoogleToken::updateOrCreate(
            ['user_id' => $user->id],
            [
                'access_token' => $token['access_token'],
                'refresh_token' => $token['refresh_token'] ?? optional($user->googleToken)->refresh_token,
                'expires_at' => now()->addSeconds($token['expires_in']),
            ]
        );
    }

    /**
     * Prepara el cliente autenticado para un usuario, refrescando el token si expiró.
     */
    protected function clientFor(User $user): GoogleClient
    {
        $googleToken = $user->googleToken;

        if (! $googleToken) {
            throw new RuntimeException('El usuario no ha vinculado su cuenta de Google.');
        }

        $this->client->setAccessToken([
            'access_token' => $googleToken->access_token,
            'refresh_token' => $googleToken->refresh_token,
        ]);

        if ($this->client->isAccessTokenExpired()) {
            if (! $googleToken->refresh_token) {
                throw new RuntimeException('Sesión de Google expirada. Debes volver a vincular tu cuenta.');
            }

            $newToken = $this->client->fetchAccessTokenWithRefreshToken($googleToken->refresh_token);

            $googleToken->update([
                'access_token' => $newToken['access_token'],
                'expires_at' => now()->addSeconds($newToken['expires_in']),
            ]);
        }

        return $this->client;
    }

    /**
     * Sube o actualiza el archivo .sqlite en Drive.
     * Si ya existe (drive_file_id guardado), lo actualiza; si no, lo crea.
     */
    public function subirBaseDeDatos(User $user): GoogleToken
    {
        $client = $this->clientFor($user);
        $drive = new GoogleDrive($client);
        $googleToken = $user->googleToken;

        $rutaLocal = database_path('database.sqlite');
        $contenido = file_get_contents($rutaLocal);

        if ($googleToken->drive_file_id) {
            // Actualiza el archivo existente
            $fileMetadata = new DriveFile();
            $drive->files->update(
                $googleToken->drive_file_id,
                $fileMetadata,
                [
                    'data' => $contenido,
                    'mimeType' => 'application/x-sqlite3',
                    'uploadType' => 'media',
                ]
            );
        } else {
            // Primera vez: crea el archivo y guarda su ID
            $fileMetadata = new DriveFile([
                'name' => 'becados_database.sqlite',
                'parents' => [$this->obtenerOCrearCarpeta($drive)],
            ]);

            $archivo = $drive->files->create(
                $fileMetadata,
                [
                    'data' => $contenido,
                    'mimeType' => 'application/x-sqlite3',
                    'uploadType' => 'multipart',
                    'fields' => 'id',
                ]
            );

            $googleToken->update(['drive_file_id' => $archivo->id]);
        }

        $googleToken->update(['last_synced_at' => now()]);

        return $googleToken->fresh();
    }

    /**
     * Descarga la base de datos de Drive y reemplaza la local.
     * Hace un backup de la local antes de sobreescribir, por seguridad.
     */
    public function descargarBaseDeDatos(User $user): void
    {
        $client = $this->clientFor($user);
        $drive = new GoogleDrive($client);
        $googleToken = $user->googleToken;

        if (! $googleToken->drive_file_id) {
            throw new RuntimeException('No hay una base de datos respaldada en Drive todavía.');
        }

        $contenido = $drive->files->get($googleToken->drive_file_id, ['alt' => 'media'])
            ->getBody()
            ->getContents();

        $rutaLocal = database_path('database.sqlite');

        // Backup de seguridad antes de sobreescribir
        $rutaBackup = database_path('database_backup_' . now()->format('Y_m_d_His') . '.sqlite');
        copy($rutaLocal, $rutaBackup);

        file_put_contents($rutaLocal, $contenido);

        $googleToken->update(['last_synced_at' => now()]);
    }

    /**
     * Compara fechas de modificación: local vs. Drive.
     * Retorna info para que el frontend decida si sugerir sincronizar.
     */
    public function verificarEstadoSincronizacion(User $user): array
    {
        $googleToken = $user->googleToken;

        if (! $googleToken || ! $googleToken->drive_file_id) {
            return [
                'vinculado' => (bool) $googleToken,
                'respaldo_existe' => false,
                'al_dia' => false,
                'ultima_sincronizacion' => null,
                'modificado_remoto' => null,
            ];
        }

        $client = $this->clientFor($user);
        $drive = new GoogleDrive($client);

        $archivoRemoto = $drive->files->get($googleToken->drive_file_id, ['fields' => 'modifiedTime, md5Checksum']);

        $rutaLocal = database_path('database.sqlite');
        $md5Local = md5_file($rutaLocal);

        $alDia = $md5Local === $archivoRemoto->getMd5Checksum();

        return [
            'vinculado' => true,
            'respaldo_existe' => true,
            'al_dia' => $alDia,
            'ultima_sincronizacion' => $googleToken->last_synced_at?->toIso8601String(),
            'modificado_remoto' => $archivoRemoto->getModifiedTime(),
        ];
    }

    protected function obtenerOCrearCarpeta(GoogleDrive $drive): string
    {
        $nombreCarpeta = config('services.google.backup_folder', 'Becados_Backups');

        $resultado = $drive->files->listFiles([
            'q' => "name='{$nombreCarpeta}' and mimeType='application/vnd.google-apps.folder' and trashed=false",
            'fields' => 'files(id, name)',
        ]);

        if (count($resultado->getFiles()) > 0) {
            return $resultado->getFiles()[0]->getId();
        }

        $carpeta = new DriveFile([
            'name' => $nombreCarpeta,
            'mimeType' => 'application/vnd.google-apps.folder',
        ]);

        $creada = $drive->files->create($carpeta, ['fields' => 'id']);

        return $creada->id;
    }
}
