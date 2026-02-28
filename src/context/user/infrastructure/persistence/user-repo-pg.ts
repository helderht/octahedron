import type { IUserRepository } from '../../domain/repositories/iuser-repository.js'
import { pool } from '../../../../infrastructure/db/pg.js'
import { User } from '../../domain/entities/user-entity.js'
import { userCommands } from '../cqrs/user-commands.js'
import { userQueries } from '../cqrs/user-queries.js'

export class UserRepositoryPG implements IUserRepository {
  async findUserByEmail(email: string): Promise<User | null> {
    const user = await pool.query(userQueries.findUserByEmail, [email])

    if (user.rows.length === 0) return null

    const userFound = User.create({
      id: user.rows[0].id,
      name: user.rows[0].name,
      email: user.rows[0].email,
      password: user.rows[0].password,
      status: user.rows[0].status,
      role: user.rows[0].role,
      avatar: user.rows[0].avatar,
      createdAt: user.rows[0].createdAt
    })
    return userFound
  }

  async createUser(user: User): Promise<void | Error> {
    const values = [
      user.idValue,
      user.nameValue,
      user.emailValue,
      user.passwordValue,
      user.statusValue,
      user.roleValue,
      user.avatarValue,
      user.createdAtValue
    ]

    const resp = await pool.query(userCommands.createUser, values)

    if (resp.rows.length === 0) throw new Error('fail on write db')
    return undefined
  }

  async infoUser(id: string): Promise<User | null> {
    const user = await pool.query(userQueries.findUserById, [id])

    if (user.rows.length === 0) return null

    const userFound = User.create({
      id: user.rows[0].id,
      name: user.rows[0].name,
      email: user.rows[0].email,
      password: user.rows[0].password,
      status: user.rows[0].status,
      role: user.rows[0].role,
      avatar: user.rows[0].avatar,
      createdAt: user.rows[0].createdAt
    })
    return userFound
  }
}
