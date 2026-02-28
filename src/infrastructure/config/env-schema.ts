import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development']),
  PORT: z.string().regex(/^\d+$/, 'port is number').transform(Number),
  HOST_DB: z.string(),
  PORT_DB: z.string().regex(/^\d+$/, 'port is number').transform(Number),
  USER_DB: z.string(),
  PASS_DB: z.string(),
  NAME_DB: z.string(),
  SECRET_KEY: z.string(),
  CORS_ORIGIN: z.string()
})

export { envSchema }
