import jwt from 'jsonwebtoken'
import type { ITokenService } from '../../domain/services/itoken-service.js'
import type { StringValue } from 'ms'

export class TokenServiceJWT implements ITokenService {
  createToken(id: string, email: string, exp: StringValue): string {
    return jwt.sign({ id, email }, 'keysecret', { expiresIn: exp })
  }
}
