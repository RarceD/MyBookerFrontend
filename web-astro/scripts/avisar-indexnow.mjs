// Avisa a Bing, Yandex y demás buscadores (IndexNow) de las páginas que salen hoy en la cola.
// Uso, tras construir y copiar la web: node scripts/avisar-indexnow.mjs
import fs from 'node:fs';
const CLAVE = '9cd5387873a1db0c1edd3912804a46e0';
const SITIO = 'https://meapunto.online';
const lanzamiento = process.env.LANZAMIENTO;
if (!lanzamiento) { console.log('Sin LANZAMIENTO: nada que avisar'); process.exit(0); }
const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
// Calcula las fechas igual que src/lib/publicado.ts (martes y jueves desde el lanzamiento).
function fecha(orden) {
  const d = new Date(lanzamiento + 'T12:00:00Z'); let n = -1;
  for (;;) { if (n === -1 || [2, 4].includes(d.getUTCDay())) n++; if (n === orden) return d.toISOString().slice(0, 10); d.setUTCDate(d.getUTCDate() + 1); }
}
const urls = [];
for (const [c, base] of [['articulos', '/guias/'], ['reservas', '/reservas/']]) for (const f of fs.readdirSync(`src/content/${c}`)) {
  const orden = +fs.readFileSync(`src/content/${c}/${f}`, 'utf-8').match(/^orden: (\d+)/m)[1];
  if (fecha(orden) === hoy) urls.push(SITIO + base + f.replace(/\.md$/, '/'));
}
if (hoy === lanzamiento) urls.push(SITIO + '/', SITIO + '/guias/', SITIO + '/reservas/', SITIO + '/alternativas/');
if (!urls.length) { console.log('Hoy no sale ninguna página'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'meapunto.online', key: CLAVE, keyLocation: `${SITIO}/${CLAVE}.txt`, urlList: urls }) });
console.log(r.status, urls.join('\n'));
