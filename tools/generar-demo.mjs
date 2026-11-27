// Crea data/demo.json con datos REALES consultados a tu backend (necesita Node 18+ y el backend funcionando).
//   node tools/generar-demo.mjs http://localhost/practica-07-itchio/api
import { readFile, writeFile } from 'node:fs/promises';
const base = (process.argv[2] || '').replace(/\/$/, '');
if (!base) { console.error('Uso: node tools/generar-demo.mjs URL_DE_LA_API'); process.exit(1); }
const RADIO = 250;
const espera = ms => new Promise(r => setTimeout(r, ms));
async function api(ruta) {
  const res = await fetch(`${base}/index.php?_ruta=${ruta.replace('?', '&')}`, { signal: AbortSignal.timeout(60000) });
  const j = await res.json();
  if (!res.ok || !j.ok) throw new Error(j.error || `HTTP ${res.status}`);
  return j;
}
const leer = async f => JSON.parse(await readFile(new URL('../data/' + f, import.meta.url)));
const salida = { generado: new Date().toISOString(), puntos: [], mapas: {} };
const faltan = [];

for (const u of await leer('ubicaciones.json')) {
  console.log('Consultando', u.nombre);
  try {
    const punto = (await api(`/geo/punto?lat=${u.lat}&lon=${u.lon}`)).data;
    const conteos = (await api(`/geo/ocurrencias/conteos?lat=${u.lat}&lon=${u.lon}&radio_km=${RADIO}`)).data;
    if (!punto.clima) throw new Error('sin clima');
    for (const k of ['clima', 'actual', 'suelo']) if (!punto[k]) faltan.push(`${u.nombre}: ${k}`);
    if (conteos.some(c => c.region == null)) faltan.push(`${u.nombre}: conteos GBIF`);
    salida.puntos.push({ nombre: u.nombre, lat: u.lat, lon: u.lon, radio_km: RADIO, punto, conteos });
  } catch (e) { faltan.push(`${u.nombre}: ${e.message}`); }
  await espera(13000);   // límite de SoilGrids (~5 consultas por minuto)
}
for (const e of await leer('especies.json')) {
  try { salida.mapas[e.id] = (await api(`/geo/ocurrencias/mapa?especie_id=${e.id}`)).data; }
  catch (err) { faltan.push(`mapa de ${e.nombre_cientifico}: ${err.message}`); }
}
await writeFile(new URL('../data/demo.json', import.meta.url), JSON.stringify(salida));
console.log(`\nListo: ${salida.puntos.length} ubicaciones, ${Object.keys(salida.mapas).length} mapas.`);
if (faltan.length) console.log('Faltó (puedes volver a ejecutar):\n - ' + faltan.join('\n - '));
