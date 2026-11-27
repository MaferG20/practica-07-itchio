# Página de itch.io

## Configuración
- Kind of project: **HTML** · marcar *This file will be played in the browser*
- Viewport: 1280 × 720 · activar **Fullscreen button** y *Mobile friendly*
- Pricing: **No payments** · Visibility: Draft → Restricted → Public

## Título
Observatorio Global de Cultivos

## Descripción corta
Haz clic en el globo y descubre qué tan apto es un lugar para cultivar tulipanes, con clima, suelo y biodiversidad.

## Descripción
**¿Qué hace?** Evalúa la idoneidad (0–100) de cualquier punto del planeta para especies de tulipán y simula su crecimiento con el clima del lugar.

**Cómo se usa**
1. Gira el globo y haz clic en un punto o en una ubicación de ejemplo.
2. Revisa clima, suelo, registros GBIF e idoneidad.
3. Pulsa *Simular crecimiento aquí*.
4. Fija dos lugares como A y B y compáralos.

Si el servidor no responde, aparece *Modo demo* y funcionan las ubicaciones de ejemplo con datos precargados.

**Fuentes de datos:** NASA POWER · Open-Meteo (CC BY 4.0) · SoilGrids, ISRIC (CC BY 4.0) · GBIF.org (licencia según el conjunto de datos) · Nominatim / OpenStreetMap (ODbL).

**Créditos:** Desarrollado por Maria Fernanda Guerrero Gutierrez. Proyecto realizado para la clase del Profesor José Luis David Bonilla. Herramientas: Three.js, Chart.js, FlightPHP, PHP, MySQL, esbuild, itch.io.

*Simulación académica*

## Etiquetas
agriculture, science, simulation, data-visualization, 3d, threejs, education, maps

## Material
- Portada 630×500: `assets/portada-630x500.png` (o cámbiala por una captura real del globo con marcadores).
- Capturas: globo, panel de idoneidad, laboratorio 3D, comparación A/B.
- GIF de 10–20 s: clic en un lugar → idoneidad → simular. Video de la entrega: máximo 30 s.

## Devlog 1.0
**Versión 1.0: el observatorio sale del laboratorio**
- Publicado en el navegador, sin instalar nada.
- Modo demo con ubicaciones precargadas.
- Créditos dentro de la app y ajustes para pantallas pequeñas.

## Capturas para Classroom
- [ ] Página del proyecto
- [ ] App dentro del iframe
- [ ] Modo demo activo
- [ ] Consola sin errores de CORS
- [ ] Resultado de `fetch('https://TU-SERVIDOR/api/index.php/health').then(r=>r.json()).then(console.log)` ejecutado en el contexto del iframe
