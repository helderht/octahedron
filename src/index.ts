import morgan from 'morgan'
import cors from 'cors'
import express from 'express'
import path from 'path'
import cookieParser from 'cookie-parser'
import { createServer } from 'node:http'
import { env } from './infrastructure/config/env.js'
import { logger } from './infrastructure/logs/pino.js'
import { appRouter } from './infrastructure/routes/app-routes.js'

const __dirname = new URL('.', import.meta.url).pathname

const app = express()
app
  .set('port', env.PORT)
  .use(morgan('dev'))
  .use(cors({ origin: env.CORS_ORIGIN, credentials: true }))
  .use(express.json())
  .use(cookieParser())
  .use('/docs', express.static(path.join(__dirname, 'docs')))
  .use('/api', appRouter)

const server = createServer(app)
server.listen(app.get('port'), () => {
  logger.info('< OCTAHEDRON UP 🚀 >')
})
