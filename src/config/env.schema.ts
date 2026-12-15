import { z } from 'zod';

// Describes every environment variable the app needs, and what a valid value looks like.
// ConfigModule checks process.env against this once, at startup.
export const envSchema = z.object({
  // Required (no default), must be a URL starting with postgres:// or postgresql://
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),

  // .env values are always strings; coerce turns "3000" into the number 3000.
  PORT: z.coerce.number().int().positive().default(3000),

  // Must be one of these three strings; 'development' if not set.
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
});

// A TypeScript type generated from the schema:
// { DATABASE_URL: string; PORT: number; NODE_ENV: 'development' | 'production' | 'test' }
export type Env = z.infer<typeof envSchema>;
