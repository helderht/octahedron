import { failure, success, type Result } from '../../../../kernel/common/result.js'
import type { IUserRepository } from '../../domain/repositories/iuser-repository.js'

export class UserInfoUseCase {
  constructor(private readonly _iuserRepo: IUserRepository) {}

  execute = async (id: string): Promise<Result<object, Error>> => {
    const me = await this._iuserRepo.infoUser(id)

    if (!me) return failure(new Error('not found info user'))

    const user = {
      id: me.idValue,
      name: me.nameValue,
      email: me.emailValue,
      status: me.statusValue,
      role: me.roleValue,
      avatar: me.avatarValue
    }
    return success(user)
  }
}
