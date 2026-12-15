import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      orden: z.number(),
      categorias: z.array(z.enum(['web', 'android', 'ia', 'automatizacion'])).min(1),
      estado: z.string(),
      resumen: z.string(),
      etiquetaDecision: z.string(),
      decision: z.string(),
      tags: z.array(z.string()),
      captura: image().optional(),
      capturaAlt: z.string().optional(),
      demo: z.string().url().optional(),
      demoAviso: z.string().optional(),
      repo: z.string().url().optional(),
      destacado: z.boolean().default(false),
      en: z
        .object({
          estado: z.string().optional(),
          resumen: z.string().optional(),
          etiquetaDecision: z.string().optional(),
          decision: z.string().optional(),
          capturaAlt: z.string().optional(),
          demoAviso: z.string().optional(),
        })
        .optional(),
    }),
});

const experiencia = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experiencia' }),
  schema: z.object({
    rol: z.string(),
    empresa: z.string(),
    inicio: z.string().regex(/^\d{4}-\d{2}$/),
    fin: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    descripcion: z.string(),
    tags: z.array(z.string()),
    en: z.object({ rol: z.string().optional(), descripcion: z.string().optional() }).optional(),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lab' }),
  schema: z.object({
    titulo: z.string(),
    orden: z.number().default(0),
    estado: z.enum(['en-curso', 'planificado', 'hecho']),
    descripcion: z.string(),
    spec: z.string().optional(),
    en: z.object({ titulo: z.string().optional(), descripcion: z.string().optional() }).optional(),
  }),
});

const notas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notas' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    resumen: z.string(),
    borrador: z.boolean().default(false),
  }),
});

const equipos = defineCollection({
  loader: file('./src/data/equipos.yaml'),
  schema: z.object({
    nombre: z.string(),
    hardware: z.string().optional(),
    modelo: z.string().optional(),
    tokensPorSegundo: z.number().optional(),
  }),
});

const specs = defineCollection({
  loader: glob({
    pattern: '*/spec.md',
    base: './openspec/specs',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({}).passthrough(),
});

export const collections = { proyectos, experiencia, lab, notas, equipos, specs };
