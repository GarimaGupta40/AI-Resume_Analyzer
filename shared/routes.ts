import { z } from 'zod';
import { analysisSchema, suggestionSchema } from './schema';

export const api = {
  analyze: {
    process: {
      method: 'POST' as const,
      path: '/api/analyze',
      input: z.object({
        text: z.string().optional(),
        role: z.string(),
      }),
      responses: {
        200: analysisSchema,
      },
    },
    suggestions: {
      method: 'POST' as const,
      path: '/api/suggestions',
      input: z.object({
        role: z.string(),
      }),
      responses: {
        200: z.array(suggestionSchema),
      },
    },
  },
};
