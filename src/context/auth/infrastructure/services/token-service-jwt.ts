import jwt, { type JwtPayload } from 'jsonwebtoken'
import type { ITokenService } from '../../domain/services/itoken-service.js'
import type { StringValue } from 'ms'
import { env } from '../../../../infrastructure/config/env.js'

export class TokenServiceJWT implements ITokenService {
  createToken(id: string, email: string, exp: StringValue): string {
    return jwt.sign({ id, email }, env.SECRET_KEY, { expiresIn: exp })
  }

  decodeToken(token: string): { id: string; email: string } | Error {
    try {
      const contentToken = jwt.verify(token, env.SECRET_KEY) as JwtPayload
      const { id, email } = contentToken
      return { id, email }
    } catch (error) {
      if (
        error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError ||
        error instanceof jwt.NotBeforeError
      )
        return new Error(error.message)
      return new Error('unexpected decode token error')
    }
  }
}
