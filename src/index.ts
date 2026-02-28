import morgan from 'morgan'
import cors from 'cors'
import express from 'express'
import { createServer } from 'node:http'
import cookieParser from 'cookie-parser'
import { env } from './infrastructure/config/env.js'
import { logger } from './infrastructure/logs/pino.js'
import { appRouter } from './infrastructure/routes/app-routes.js'

const app = express()
app
  .set('port', env.PORT)
  .use(morgan('dev'))
  .use(cors({ origin: env.CORS_ORIGIN, credentials: true }))
  .use(express.json())
  .use(cookieParser())
  .use('/api', appRouter)

const server = createServer(app)
server.listen(app.get('port'), () => {
  logger.info('<- server ok ->')
})
