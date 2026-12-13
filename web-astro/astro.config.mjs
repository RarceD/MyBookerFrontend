// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import enlacesVivos from './integraciones/enlaces-vivos.mjs';

// Web comercial de MeApunto. Español en la raíz; el resto de idiomas con prefijo (/en/, /fr/, /pt/) cuando se traduzcan.
export default defineConfig({
  site: 'https://meapunto.online',
  trailingSlash: 'always',
  // Páginas de la web anterior (28-oct-2026): que no se pierda lo que Google ya conoce. En nginx van como 301 (docs/publicar.md).
  redirects: {
    '/comunidades/': '/',
    '/administradores-de-fincas/': '/',
    '/reservar-pista-padel-urbanizacion/': '/reservas/pista-de-padel/',
    '/normas-pista-padel-comunidad/': '/guias/normas-pista-padel-comunidad-de-vecinos/',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [enlacesVivos(), sitemap({ filter: (p) => !/aviso-legal|privacidad|404/.test(p), i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } } })],
});
