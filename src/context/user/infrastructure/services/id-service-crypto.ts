import { randomUUID } from 'node:crypto'
import type { IIdService } from '../../domain/services/iid-service.js'

export class IdServiceCrypto implements IIdService {
  generateUUID(): string {
    return randomUUID()
  }
}
