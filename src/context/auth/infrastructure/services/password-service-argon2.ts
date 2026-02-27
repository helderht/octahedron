import { verify } from 'argon2'
import type { IPasswordService } from '../../domain/services/ipassword-service.js'

export class PasswordServiceArgon2 implements IPasswordService {
  async verifyPassword(hash: string, password: string): Promise<boolean> {
    return await verify(hash, password)
  }
}
