import { randomUUID } from 'node:crypto'
import type { IUserIdService } from '../../domain/services/iuser-id-service.js'

export class UserIdServiceCrypto implements IUserIdService {
  generateUUID(): string {
    return randomUUID()
  }
}
