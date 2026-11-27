import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.enum([
        'Chatbots',
        'Prompts',
        'Herramientas de IA',
        'Tutoriales',
        'Estudios de caso',
        'Carrera',
        'Certificaciones',
      ]),
      date: z.date(),
      updated: z.date().optional(),
      translation: z.string().optional(),
      related: z.array(z.string()).optional(),
      readingTime: z.string().optional(),
      draft: z.boolean().optional().default(false),
      image: image().optional(),
      imageAlt: z.string().trim().min(1).optional(),
    }).refine(({ image, imageAlt }) => !image || !!imageAlt, {
      path: ['imageAlt'],
      message: 'Escribe un texto alternativo para la imagen de portada.',
    }),
});

export const collections = { blog };
