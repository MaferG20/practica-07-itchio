// Créditos visibles dentro de la aplicación (y por tanto dentro de itch.io)
const AUTOR = 'Maria Fernanda Guerrero Gutierrez';
const d = document.createElement('dialog');
d.id = 'creditos';
d.innerHTML = `
  <h3>Observatorio Global de Cultivos</h3>
  <p>Desarrollado por <b>${AUTOR}</b></p>
  <p>Proyecto realizado para la clase del <b>Profesor José Luis David Bonilla</b>.</p>
  <p><b>Herramientas:</b> Three.js, Chart.js, JavaScript, HTML, CSS, PHP, FlightPHP, MySQL, esbuild e itch.io.</p>
  <p><b>Datos:</b> NASA POWER (NASA Langley Research Center) · Open-Meteo (CC BY 4.0) · SoilGrids, ISRIC (CC BY 4.0) ·
  GBIF.org (CC0, CC BY o CC BY-NC según el conjunto de datos) · Nominatim, © colaboradores de OpenStreetMap (ODbL).</p>
  <p><b>Texturas del globo:</b> ejemplos de Three.js y three-globe.</p>
  <p>Los resultados son una simulación académica, no una recomendación agronómica.</p>
  <form method="dialog"><button class="verde">Cerrar</button></form>`;
document.body.appendChild(d);
document.getElementById('bCreditos').addEventListener('click', () => d.showModal());
