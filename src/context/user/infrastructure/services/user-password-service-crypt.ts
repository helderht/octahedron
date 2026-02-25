import { hash } from 'argon2'
import type { IUserPasswordService } from '../../domain/services/iuser-password-service.js'

export class UserPasswordServiceArgon2 implements IUserPasswordService {
  async encryptPassword(password: string): Promise<string> {
    return await hash(password)
  }
}
