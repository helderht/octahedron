import { pool } from '../../../../infrastructure/db/pg.js'
import { Auth } from '../../domain/entities/auth-entity.js'
import type { IAuthRepository } from '../../domain/repositories/iauth-repository.js'
import { authQueries } from '../cqrs/auth-query.js'

export class AuthRepositoryPG implements IAuthRepository {
  async findAuthByEmail(email: string): Promise<Auth | null> {
    const auth = await pool.query(authQueries.findAuthByEmail, [email])

    if (auth.rows.length === 0) return null

    const authFound = Auth.create({
      id: auth.rows[0].id,
      email: auth.rows[0].email,
      password: auth.rows[0].password,
      status: auth.rows[0].status,
      role: auth.rows[0].role
    })
    return authFound
  }

  async findAuthById(id: string): Promise<Auth | null> {
    const auth = await pool.query(authQueries.findAuthById, [id])

    if (auth.rows.length === 0) return null

    const authFound = Auth.create({
      id: auth.rows[0].id,
      email: auth.rows[0].email,
      password: auth.rows[0].password,
      status: auth.rows[0].status,
      role: auth.rows[0].role
    })
    return authFound
  }
}
