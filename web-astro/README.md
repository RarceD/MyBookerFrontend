# Web comercial de MeApunto

Astro estático. `npm run dev` (puerto 4330) · `npm run build` → `dist/`.

- Textos por idioma: `src/i18n/textos.ts` (es en `/`, en en `/en/`). Para otro idioma: copiar el bloque, traducir, darlo de alta en `idiomas` y crear `src/pages/<idioma>/index.astro`.
- Capturas de la app: hechas con la app real y datos de ejemplo (`public/img/app-*.webp`).

## Pendiente antes de publicar
- Crear el buzón contacto@meapunto.online (o reenvío al Gmail de MeApunto).
- Promesa aprobada por Nuño: se activa ya y, si la junta vota que no, se desactiva sin coste.
- Dominio: web en meapunto.online y la app en app.meapunto.online (DNS, nginx y certificado, Rubén).
- Formulario de demo propio (ahora abre el correo).
- Decidir tarifa pública: ver docs/estudio_precios_2026-12.md.
