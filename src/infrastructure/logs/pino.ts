import { env } from '../config/env.js'
import pino from 'pino'

const pinoConfig = {
  development: {
    base: null,
    level: 'debug',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:mm:ss',
        ignore: 'pid, hostname, name'
      }
    }
  }
}

export const logger = pino(pinoConfig[env.NODE_ENV])
