import { env } from '../config/env.js'
import pino from 'pino'

const pinoConfig = {
  development: {
    level: 'debug',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:mm:ss',
        ignore: 'pid'
      }
    }
  }
}

export const logger = pino(pinoConfig[env.NODE_ENV])
