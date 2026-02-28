import type { User } from '../entities/user-entity.js'

export interface IUserRepository {
  findUserByEmail(email: string): Promise<User | null>
  createUser(user: User): Promise<void | Error>
  infoUser(id: string): Promise<User | null>
}
