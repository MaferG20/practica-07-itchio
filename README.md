# practica-07-itchio · Observatorio Global de Cultivos

**Proyecto en itch.io:** https://maferg20.itch.io/observatorio-global-de-cultivos
**Backend (Render + TiDB Cloud):** https://observatorio-p07.onrender.com/api/health

Versión pública de la Práctica 06: frontend estático en itch.io, backend FlightPHP + MySQL en un hosting con HTTPS y modo demo de respaldo. La documentación original está en `README_P06.md`.

## 1. Datos del modo demo (con XAMPP encendido)
Copia la carpeta a `htdocs` (usa la base de datos de la P06) y ejecuta:

    npm run demo -- http://localhost/practica-07-itchio/api

Tarda unos minutos. Consulta las 8 ubicaciones de `data/ubicaciones.json`. Revisa la lista de faltantes al final.

## 2. Backend en línea (Render + MySQL externo)
1. Crea un MySQL en un proveedor externo e importa `database/schema.sql` y `seed.sql` (quita `CREATE DATABASE` y `USE` si no te deja crear la base).
2. En Render crea un *Web Service* desde este repositorio (usa el `Dockerfile`).
3. Variables de entorno: `P06_DB_HOST`, `P06_DB_PORT`, `P06_DB_NAME`, `P06_DB_USER`, `P06_DB_PASS`, `P06_USER_AGENT` (con tu correo) y, si el MySQL exige TLS, `P06_DB_SSL_CA=/etc/ssl/certs/ca-certificates.crt`.
   El `Dockerfile` ya escucha en el puerto `PORT` de Render y activa `.htaccess`.
4. Comprueba `https://TU-SERVIDOR/api/index.php/health`.

## 3. Build
Escribe en `.env.production`:

    P07_API_URL=https://TU-SERVIDOR/api

    npm install
    npm run build

Resultado: `dist/` y `build-p07.zip` (en Windows, comprime el contenido de `dist/`).

Si el servidor está dormido, la app entra en modo demo y cada 10 s vuelve a probar durante 2 minutos; cuando responde, cambia sola a datos en vivo.

## 4. itch.io
Sube el ZIP siguiendo `ITCH.md`. La portada está en `assets/portada-630x500.png` (no entra al build). Sube también el ZIP a *Releases* en GitHub.

## 5. Publicación automática
Sube a GitHub el `.env.production` y el `data/demo.json` llenos (no contienen secretos). Cambia `TU_USUARIO/TU_PROYECTO` en `.github/workflows/itch.yml`, crea el secreto `BUTLER_API_KEY` y ejecuta `git tag v1.0.1 && git push origin v1.0.1`.

## Seguridad
- Nunca subas `api/config.local.php`.
- CORS no es autenticación: las rutas POST y DELETE quedan accesibles para cualquiera que conozca la URL. No guardes datos sensibles.
- El frontend carga Three.js, Chart.js y las texturas desde CDN: sin ellos la app no abre, aunque el modo demo tenga datos.
