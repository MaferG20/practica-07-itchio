// Build de producción para itch.io:  npm run build  →  dist/  (index.html en la raíz, rutas relativas)
import * as esbuild from 'esbuild';
import { readFile, writeFile, mkdir, rm, cp, readdir, stat } from 'node:fs/promises';
import { execSync } from 'node:child_process';

const env = await readFile('.env.production', 'utf8').catch(() => '');
const api = (process.env.P07_API_URL || env.match(/^P07_API_URL=(.*)$/m)?.[1] || '').trim().replace(/\/$/, '');
if (api && !api.startsWith('https://')) throw new Error('P07_API_URL debe empezar con https:// (itch.io bloquea http)');
if (!api) console.warn('AVISO: sin P07_API_URL, el build funcionará solo en modo demo.');
const demo = JSON.parse(await readFile('data/demo.json', 'utf8'));
if (!demo.puntos.length) console.warn('AVISO: data/demo.json está vacío. Ejecuta tools/generar-demo.mjs antes de publicar.');

await rm('dist', { recursive: true, force: true });
await mkdir('dist/data', { recursive: true });
await esbuild.build({ entryPoints: ['app.js', 'js/creditos.js'], outbase: '.', outdir: 'dist', bundle: true, minify: true, format: 'esm', external: ['three', 'three/addons/*'] });
for (const f of ['style.css', 'geo.css']) await esbuild.build({ entryPoints: [f], outfile: 'dist/' + f, minify: true });
for (const f of ['index.html', 'shaders']) await cp(f, 'dist/' + f, { recursive: true });
await cp('assets', 'dist/assets', { recursive: true, filter: s => !s.endsWith('.md') && !s.includes('portada') });
for (const f of ['especies.json', 'ubicaciones.json', 'demo.json']) await writeFile('dist/data/' + f, JSON.stringify(JSON.parse(await readFile('data/' + f, 'utf8'))));
await writeFile('dist/config.js', `window.P06_API=${JSON.stringify(api || './api')};\n`);

let n = 0, bytes = 0;
for (const f of await readdir('dist', { recursive: true })) { const s = await stat('dist/' + f); if (s.isFile()) { n++; bytes += s.size; } }
console.log(`dist/: ${n} archivos, ${(bytes / 1024).toFixed(1)} KB`);
await rm('build-p07.zip', { force: true });
try { execSync('zip -qr ../build-p07.zip .', { cwd: 'dist' }); console.log('Creado build-p07.zip'); }
catch {
  try { execSync('tar -a -cf ../build-p07.zip ' + (await readdir('dist')).map(f => '"' + f + '"').join(' '), { cwd: 'dist' }); console.log('Creado build-p07.zip'); }
  catch { console.log('No hay "zip": comprime el CONTENIDO de dist/ (no la carpeta).'); }
}
