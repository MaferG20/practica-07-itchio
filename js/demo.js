// MODO DEMO: datos reales precargados (data/demo.json, generado con tools/generar-demo.mjs).
let cache;
const cargar = () => cache ??= fetch('./data/demo.json').then(r => r.json()).catch(e => { cache = undefined; throw e; });
const SIN_DATOS = 'Modo demo: no hay datos precargados para esta consulta. Usa una de las ubicaciones de ejemplo.';

export function mostrarBanner() {
  if (typeof document === 'undefined' || document.getElementById('bannerDemo')) return;
  const b = document.createElement('div');
  b.id = 'bannerDemo';
  b.textContent = 'Modo demo: datos precargados';
  document.body.appendChild(b);
}
// Solo se responde con una ubicación guardada si el clic cae a menos de ~50 km: nunca se muestran datos de otro lugar.
async function cercano(lat, lon) {
  const d = await cargar();
  const km = p => Math.hypot(p.lat - lat, (p.lon - lon) * Math.cos(lat * Math.PI / 180)) * 111;
  const p = (d.puntos || []).find(x => km(x) <= 50);
  if (!p) throw new Error(SIN_DATOS);
  return p;
}
export const punto = async (lat, lon) => (await cercano(lat, lon)).punto;
export async function conteos(lat, lon, radio) {
  const p = await cercano(lat, lon);
  if (radio !== p.radio_km) throw new Error(`Modo demo: los conteos GBIF se guardaron con radio de ${p.radio_km} km`);
  return { items: p.conteos, fuentes: { demo: { cache: 'HIT' } } };
}
export async function mapa(especieId) {
  const m = (await cargar()).mapas?.[especieId];
  if (!m) throw new Error(SIN_DATOS);
  return m;
}
