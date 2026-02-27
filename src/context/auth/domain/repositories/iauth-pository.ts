import type { Auth } from '../entities/auth-entity.js'

export interface IAuthRepository {
  findAuthByEmail(email: string): Promise<Auth | null>
}
