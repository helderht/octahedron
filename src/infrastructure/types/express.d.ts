import 'express'

declare module 'express-serve-static-core' {
  interface Request {
    auth?: Authenticate
  }
}

interface Authenticate {
  id: string
  email: string
  role: string
}
