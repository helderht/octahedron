import { envSchema } from './env-schema.js'

const envParsed = envSchema.safeParse(process.env)
if (!envParsed) process.exit(1)

export const env = envParsed.data
