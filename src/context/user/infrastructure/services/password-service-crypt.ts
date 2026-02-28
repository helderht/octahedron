import { hash } from 'argon2'
import type { IPasswordService } from '../../domain/services/ipassword-service.js'

export class PasswordServiceArgon2 implements IPasswordService {
  async encryptPassword(password: string): Promise<string> {
    return await hash(password)
  }
}
