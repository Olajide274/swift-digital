import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    work: defineCollection({
      label: 'Selected work',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(['draft', 'published']).default('published'),
        label: z.enum(['Client project', 'Demo build', 'Own product']),
        description: fields.textarea().min(1),
        url: fields.url(),
        desktop: z.string().min(1),
        mobile: z.string().optional(),
        featured: z.boolean().default(false),
        order: z.number().int().default(0),
      }),
    }),
  },
})
