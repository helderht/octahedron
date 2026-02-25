import { logger } from '../../../../infrastructure/logs/pino.js'
import { failure, success, type Result } from '../../../../kernel/common/result.js'
import { User } from '../../domain/entities/user-entity.js'
import type { IUserRepository } from '../../domain/repositories/iuser-repo.js'
import type { IUserIdService } from '../../domain/services/iuser-id-service.js'
import type { IUserPasswordService } from '../../domain/services/iuser-password-service.js'
import type { UserRole } from '../../domain/value-objects/role-vo.js'
import type { UserStatus } from '../../domain/value-objects/status-vo.js'
import type { SignUpDTO } from '../dtos/user-dtos.js'

export class SignUpUseCase {
  constructor(
    private readonly _iUserRepo: IUserRepository,
    private readonly _iUserIdService: IUserIdService,
    private readonly _iUserPasswordService: IUserPasswordService
  ) {}

  execute = async (payload: SignUpDTO): Promise<Result<void, Error>> => {
    if (!payload) return failure(new Error('structure payload invalid'))

    const { name, email, password } = payload

    const user = await this._iUserRepo.findUserByEmail(payload.email)
    if (user) {
      logger.info({ user: user })
      return failure(new Error('email is already exist'))
    }
    const status: UserStatus = 'inactive'
    const role: UserRole = 'operator'

    try {
      const add = User.create({
        id: this._iUserIdService.generateUUID(),
        name,
        email,
        password: await this._iUserPasswordService.encryptPassword(password),
        status,
        role,
        avatar: 'default.jpg',
        createdAt: new Date()
      })

      await this._iUserRepo.createUser(add)
      return success(undefined)
    } catch (error) {
      if (error instanceof Error) return failure(error)

      return failure(new Error('domain unexpected error'))
    }
  }
}
