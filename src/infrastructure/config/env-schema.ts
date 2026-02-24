import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development']),
  PORT: z.string().regex(/^\d+$/, 'PORT is number').transform(Number)
})

export { envSchema }
