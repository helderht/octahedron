import { envSchema } from './env-schema.js'

const parsedEnv = envSchema.safeParse(process.env)
if (!parsedEnv.success) process.exit(1)

export const env = parsedEnv.data
