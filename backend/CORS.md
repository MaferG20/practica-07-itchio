# CORS del backend (en api/index.php)
Orígenes permitidos: la lista `cors_origins` de config.php, localhost y `https://*.itch.zone` / `https://*.hwcdn.net`.

    Access-Control-Allow-Origin: <origen que hizo la petición>
    Vary: Origin
    Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS
    Access-Control-Allow-Headers: Content-Type

Las peticiones OPTIONS (preflight) responden 204.
