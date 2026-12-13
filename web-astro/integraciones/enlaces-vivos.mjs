// Con la publicación escalonada, una página ya publicada puede enlazar a otra que aún no ha salido.
// Al terminar el build, los enlaces internos a páginas que no existen se quitan (queda el texto, sin enlace),
// y los <li> que solo contenían ese enlace se borran. Así nunca hay enlaces rotos.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

async function html(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await html(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function enlacesVivos() {
  return {
    name: 'enlaces-vivos',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const ficheros = await html(raiz);
        const rutas = new Set(ficheros.map((f) => '/' + path.relative(raiz, f).replace(/\\/g, '/').replace(/index\.html$/, '')));
        const existe = (href) => {
          const limpio = href.split('#')[0].split('?')[0];
          if (!limpio || /\.[a-z0-9]+$/i.test(limpio)) return true; // ficheros (css, png, xml, txt…)
          return rutas.has(limpio.endsWith('/') ? limpio : limpio + '/');
        };
        let quitados = 0;
        for (const f of ficheros) {
          const antes = await readFile(f, 'utf-8');
          let s = antes.replace(/<li>\s*<a href="(\/[^"]*)"[^>]*>[\s\S]*?<\/a>\s*<\/li>/g, (m, href) => (existe(href) ? m : (quitados++, '')));
          s = s.replace(/<a href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (m, href, _a, texto) => (existe(href) ? m : (quitados++, texto)));
          s = s.replace(/<ul>\s*<\/ul>/g, '');
          if (s !== antes) await writeFile(f, s);
        }
        logger.info(`${quitados} enlaces a páginas aún sin publicar, quitados`);
      },
    },
  };
}
