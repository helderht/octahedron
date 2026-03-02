import { failure, success, type Result } from '../../../../kernel/common/result.js'
import type { ITokenService } from '../../domain/services/itoken-service.js'

export class RefreshUseCase {
  constructor(private readonly _itokenSrv: ITokenService) {}

  execute = (refreshToken: string): Result<string, Error> => {
    const user = this._itokenSrv.decodeToken(refreshToken)

    if (user instanceof Error) return failure(new Error(user.message))

    const { id, email } = user
    const updatedAccessToken = this._itokenSrv.createToken(id, email, '1m')
    return success(updatedAccessToken)
  }
}
