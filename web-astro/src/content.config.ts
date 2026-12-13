// Artículos y páginas por instalación. Cada uno lleva su número en la cola de publicación («orden»):
// la fecha sale de src/lib/publicado.ts (LANZAMIENTO y ritmo). Con VISTA_PREVIA=1 se genera todo.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categorias = z.enum(['piscina', 'padel', 'tenis', 'gimnasio', 'sauna', 'polideportiva', 'sala', 'barbacoa', 'parque', 'huerto', 'terraza', 'garaje', 'zonas-comunes', 'junta', 'convivencia', 'apps', 'ayuntamientos', 'clubes']);

const articulos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/articulos' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(110).max(160),
    h1: z.string(),
    entradilla: z.string(),
    categoria: categorias,
    orden: z.number().int().min(0),
    actualizado: z.coerce.date(),
    preguntas: z.array(z.tuple([z.string(), z.string()])).default([]),
    relacionados: z.array(z.string()).default([]),
    fuentes: z.array(z.object({ nombre: z.string(), url: z.string().url() })).default([]),
  }),
});

const reservas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/reservas' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(110).max(160),
    h1: z.string(),
    entradilla: z.string(),
    instalacion: z.string(),
    orden: z.number().int().min(0),
    actualizado: z.coerce.date(),
    preguntas: z.array(z.tuple([z.string(), z.string()])).default([]),
    relacionados: z.array(z.tuple([z.string(), z.string()])).default([]),
  }),
});

export const collections = { articulos, reservas };
