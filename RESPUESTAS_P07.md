# Respuestas · Práctica 07
**1. ¿Qué se subió a itch.io y qué no?**
Subió el frontend estático (HTML, CSS, JavaScript, shaders y JSON). No subieron PHP, MySQL ni la caché, porque itch.io solo sirve archivos estáticos y no ejecuta código de servidor.

**2. ¿Qué hosting se eligió y qué limitaciones hubo?**
Backend en **Render** (plan gratuito, Docker, región Oregon): https://observatorio-p07.onrender.com/api/health. Base de datos en **TiDB Cloud Starter** (compatible con MySQL, gratis, 5 GiB, sin tarjeta, misma región). Elegí Render porque despliega directo desde GitHub con el Dockerfile y da HTTPS automático; como su base gratuita es PostgreSQL, usé TiDB como MySQL externo. Descarté InfinityFree por su sistema anti-bots, que puede bloquear los fetch desde el iframe.
Limitaciones encontradas:
- Render se duerme sin uso y tarda unos 50 s en despertar; la app entra en modo demo y reintenta cada 10 s hasta conectarse.
- TiDB exige TLS y usa el puerto 4000. La red de la escuela no dejó conectar a ese puerto desde mi laptop, así que importé schema.sql y seed.sql con el editor SQL web de TiDB.
- Open-Meteo a veces responde con error desde Render (IP compartida); la app lo marca como "falló" y sigue con las demás fuentes.
- En local, el MySQL de XAMPP (max_allowed_packet de 1 MB) no aceptaba guardar en caché las respuestas de GBIF; se resolvió guardando solo los campos usados y saltando la caché si la respuesta es demasiado grande.
- SoilGrids no tiene datos en zonas urbanas; si el punto no tiene suelo, se busca a ~10 km.

**3. Flujo completo**
El navegador abre la página de itch.io, que carga el juego en un iframe. El JavaScript llama por HTTPS al backend FlightPHP con latitud y longitud. El proxy busca la respuesta en la tabla cache_api de MySQL. Si no está vigente, consulta por cURL las APIs externas, guarda el resultado en la caché, lo normaliza y devuelve JSON. El frontend calcula la idoneidad y la muestra. El buscador de lugares es la excepción: consulta Open-Meteo directamente desde el navegador.

**4. Errores de CORS o mixed content**
Se agregó al CORS la expresión para https://*.itch.zone y https://*.hwcdn.net; los encabezados están en backend/CORS.md. El build rechaza una URL de API que no sea HTTPS.
No hubo errores de CORS: la prueba desde https://html-classic.itch.zone a /api/health respondió HTTP 200 con {"ok":true,"db":"conectada"} (capturas/04). El mixed content se evitó desde el inicio: Render da HTTPS y el build se detiene si P07_API_URL no empieza con https://. Los problemas reales fueron otros: el 404 en local (ruta equivocada en htdocs) y que el backend usaba el tipo `never`, que no existe en el PHP 8.0 de XAMPP.

**5. Modo demo**
Al iniciar se llama a /ping y /health con un límite conjunto de 4 s. Si fallan, se usa data/demo.json y aparece el aviso "Modo demo". Si una consulta falla después, se intenta responder con los datos precargados. Mientras está en modo demo, la app vuelve a probar el servidor cada 10 s durante 2 minutos; si despierta (Render tarda de 30 a 60 s), quita el aviso y pasa a datos en vivo sin recargar. Incluye las 8 ubicaciones del catálogo (Jutiapa, Córdoba, Lisse, Almaty, Estambul, Quetzaltenango, Mount Vernon y Mendoza), que cubren climas y países distintos. Solo responde a clics a menos de 50 km de ellas y con radio GBIF de 250 km. Guardar, historial y reportes no están disponibles.
Cada ubicación guarda el punto completo (clima NASA POWER, clima actual Open-Meteo, suelo SoilGrids y lugar Nominatim) y los conteos GBIF con radio de 250 km; además se guardan los mapas de ocurrencias de cada especie.

**6. Optimizaciones**
esbuild une y minifica el JavaScript, se minifican CSS y JSON, y se excluyen del ZIP el PHP, el SQL y las pruebas. Three.js y Chart.js siguen en CDN.
Antes: 17 archivos del frontend, 163.6 KB. Después (sin datos demo): 11 archivos, 117.8 KB. El ZIP queda muy por debajo de los límites de itch.io (1,000 archivos y 500 MB). La portada se excluye del build porque solo se usa en la página.
Final con demo.json lleno: 11 archivos, 183.9 KB (demo.json pesa 67 KB) y el ZIP comprimido 61 KB.

**7. API keys**
El frontend no contiene claves; las credenciales viven en variables de entorno del servidor. config.js solo lleva la URL pública. El build copia únicamente archivos del frontend.
Verificación: se buscó dentro de dist/ "apikey", "api_key", "pass", "password" y "secret" y no hubo ninguna coincidencia. "key" y "token" solo aparecen como nombres internos del código (keyframes, keys y un contador de consultas). La única mención de config.local.php es un texto de ayuda del diagnóstico, no su contenido. Además, .gitignore excluye api/config.local.php y el Dockerfile lo borra de la imagen.

**8. Decisiones de la página**
Título descriptivo, descripción de una frase con la acción (clic) y el resultado (aptitud para cultivar), etiquetas de agricultura y ciencia, y portada con el globo y sus marcadores.

**9. Pantallas pequeñas y completa**
Por debajo de 900 px los paneles pasan arriba y abajo para dejar el globo en medio, se oculta el nombre de la barra y la línea de tiempo. En pantalla completa el lienzo se redimensiona con el evento resize.
Probado en una ventana de unos 800 px de ancho: los paneles se apilan arriba y abajo y el globo queda visible en medio (capturas/03). En itch.io se activó el botón de pantalla completa y el viewport de 1280×720.
En tamaño de celular (375×812, emulado en el navegador sobre la versión publicada en itch.io, capturas/06) la app carga completa y conecta con el servidor ("MySQL conectado"). La barra superior acomoda los botones en dos renglones, el panel de búsqueda y capas se desplaza dentro de su propio recuadro, y el globo queda visible en la franja del medio, donde se puede girar y tocar. Lo que cambiaría: el panel de información de abajo ocupa mucho espacio vacío antes de elegir un punto; lo haría plegable o lo mostraría solo después de tocar el globo. En pantalla completa (botón de itch.io) el lienzo se redimensiona con el evento resize y aprovecha toda la pantalla.

**10. Prueba con 2 personas**
Lo probaron dos personas desde la página pública de itch.io:
- **Dayanna Lizeth Delgado Romero:** opinó que la app funciona muy bien y que la interfaz es fluida, bonita y muy funcional.
- **César Isael Ávalos Hernández:** opinó que es un software bastante detallado, informativo y útil, y que tanto las interfaces como la fluidez son excelentes.

Ambas opiniones fueron positivas sobre el funcionamiento y la interfaz. Aun así, al revisar la app en itch.io y en tamaño de celular, cambiaría:
- Hacer plegable el panel de información en celular, porque ocupa mucho espacio vacío antes de elegir un punto.
- Agregar una explicación breve de qué significa "idoneidad" y cómo se calcula.
- Mostrar un aviso más claro mientras el servidor de Render despierta (unos 50 s).
- Seguir usando las demás fuentes cuando Open-Meteo falla, como ya hace, pero explicándolo en la interfaz.

**11. Automatización**
Un flujo de GitHub Actions se activa al subir una etiqueta v*, ejecuta las pruebas y el build, y publica dist/ con butler usando el secreto BUTLER_API_KEY.

**12. itch.io frente a otras opciones**
Ventajas: publicación sencilla, página de presentación, devlog y comunidad. Desventajas: solo archivos estáticos, iframe, enfoque en videojuegos y menos control del dominio. GitHub Pages y Netlify se integran mejor con repositorios y dan URL directa; un hosting propio permite tener frontend y backend en el mismo origen, a cambio de administrarlo.
