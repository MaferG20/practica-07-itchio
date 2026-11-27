# Respuestas · Práctica 07
**1. ¿Qué se subió a itch.io y qué no?**
Subió el frontend estático (HTML, CSS, JavaScript, shaders y JSON). No subieron PHP, MySQL ni la caché, porque itch.io solo sirve archivos estáticos y no ejecuta código de servidor.

**2. ¿Qué hosting se eligió y qué limitaciones hubo?**
[COMPLETAR: hosting del backend y de MySQL, motivo y limitaciones observadas (tiempo de reposo, cuotas, bloqueos).]

**3. Flujo completo**
El navegador abre la página de itch.io, que carga el juego en un iframe. El JavaScript llama por HTTPS al backend FlightPHP con latitud y longitud. El proxy busca la respuesta en la tabla cache_api de MySQL. Si no está vigente, consulta por cURL las APIs externas, guarda el resultado en la caché, lo normaliza y devuelve JSON. El frontend calcula la idoneidad y la muestra. El buscador de lugares es la excepción: consulta Open-Meteo directamente desde el navegador.

**4. Errores de CORS o mixed content**
Se agregó al CORS la expresión para https://*.itch.zone y https://*.hwcdn.net; los encabezados están en backend/CORS.md. El build rechaza una URL de API que no sea HTTPS.
[COMPLETAR: errores que aparecieron y cómo se resolvieron.]

**5. Modo demo**
Al iniciar se llama a /ping y /health con un límite conjunto de 4 s. Si fallan, se usa data/demo.json y aparece el aviso "Modo demo". Si una consulta falla después, se intenta responder con los datos precargados. Mientras está en modo demo, la app vuelve a probar el servidor cada 10 s durante 2 minutos; si despierta (Render tarda de 30 a 60 s), quita el aviso y pasa a datos en vivo sin recargar. Incluye las 8 ubicaciones del catálogo (Jutiapa, Córdoba, Lisse, Almaty, Estambul, Quetzaltenango, Mount Vernon y Mendoza), que cubren climas y países distintos. Solo responde a clics a menos de 50 km de ellas y con radio GBIF de 250 km. Guardar, historial y reportes no están disponibles.
Cada ubicación guarda el punto completo (clima NASA POWER, clima actual Open-Meteo, suelo SoilGrids y lugar Nominatim) y los conteos GBIF con radio de 250 km; además se guardan los mapas de ocurrencias de cada especie.

**6. Optimizaciones**
esbuild une y minifica el JavaScript, se minifican CSS y JSON, y se excluyen del ZIP el PHP, el SQL y las pruebas. Three.js y Chart.js siguen en CDN.
Antes: 17 archivos del frontend, 163.6 KB. Después (sin datos demo): 11 archivos, 117.8 KB. El ZIP queda muy por debajo de los límites de itch.io (1,000 archivos y 500 MB). La portada se excluye del build porque solo se usa en la página.
[COMPLETAR: tamaño final que imprime npm run build ya con demo.json lleno.]

**7. API keys**
El frontend no contiene claves; las credenciales viven en variables de entorno del servidor. config.js solo lleva la URL pública. El build copia únicamente archivos del frontend.
Verificación: se buscó dentro de dist/ "apikey", "api_key", "pass", "password" y "secret" y no hubo ninguna coincidencia. "key" y "token" solo aparecen como nombres internos del código (keyframes, keys y un contador de consultas). La única mención de config.local.php es un texto de ayuda del diagnóstico, no su contenido. Además, .gitignore excluye api/config.local.php y el Dockerfile lo borra de la imagen.

**8. Decisiones de la página**
Título descriptivo, descripción de una frase con la acción (clic) y el resultado (aptitud para cultivar), etiquetas de agricultura y ciencia, y portada con el globo y sus marcadores.

**9. Pantallas pequeñas y completa**
Por debajo de 900 px los paneles pasan arriba y abajo para dejar el globo en medio, se oculta el nombre de la barra y la línea de tiempo. En pantalla completa el lienzo se redimensiona con el evento resize.
[COMPLETAR: lo que observaste en tu celular y en pantalla completa.]

**10. Prueba con 2 personas**
[COMPLETAR: quiénes, qué hicieron, qué les costó y qué cambiarías.]

**11. Automatización**
Un flujo de GitHub Actions se activa al subir una etiqueta v*, ejecuta las pruebas y el build, y publica dist/ con butler usando el secreto BUTLER_API_KEY.

**12. itch.io frente a otras opciones**
Ventajas: publicación sencilla, página de presentación, devlog y comunidad. Desventajas: solo archivos estáticos, iframe, enfoque en videojuegos y menos control del dominio. GitHub Pages y Netlify se integran mejor con repositorios y dan URL directa; un hosting propio permite tener frontend y backend en el mismo origen, a cambio de administrarlo.
