import jwt from 'jsonwebtoken'
import type { ITokenService } from '../../domain/services/itoken-service.js'
import type { StringValue } from 'ms'
import { env } from '../../../../infrastructure/config/env.js'

export class TokenServiceJWT implements ITokenService {
  createToken(id: string, email: string, exp: StringValue): string {
    return jwt.sign({ id, email }, env.SECRET_KEY, { expiresIn: exp })
  }
}
