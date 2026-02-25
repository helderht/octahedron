import { Pool } from 'pg'
import { env } from '../config/env.js'

const pool = new Pool({
  host: env.HOST_DB,
  port: env.PORT_DB,
  user: env.USER_DB,
  password: env.PASS_DB,
  database: env.NAME_DB
})

export { pool }
