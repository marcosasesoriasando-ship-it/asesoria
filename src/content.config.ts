import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = defineCollection({
  loader: glob({ pattern: '*.md', base: './contenido/servicios' }),
  schema: z.object({
    nombre: z.string(),
    orden: z.number().default(99),
    icono: z.string().default('fiscal'),
    resumen: z.string(),
    tituloSeo: z.string(),
    descripcionSeo: z.string(),
    incluye: z.array(z.string()).default([]),
    paraQuien: z.array(z.string()).default([]),
    preguntas: z.array(z.object({ pregunta: z.string(), respuesta: z.string() })).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './contenido/blog' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    fecha: z.coerce.date(),
    categoria: z.string().default('Novedades'),
    borrador: z.boolean().default(true),
    imagen: z.string().optional(),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: 'nosotros.md', base: './contenido' }),
  schema: z.object({
    titular: z.string(),
    intro: z.string(),
    valores: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
  }),
});

export const collections = { servicios, blog, paginas };
