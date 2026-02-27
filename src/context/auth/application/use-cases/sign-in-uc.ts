import { logger } from '../../../../infrastructure/logs/pino.js'
import { failure, success, type Result } from '../../../../kernel/common/result.js'
import type { IAuthRepository } from '../../domain/repositories/iauth-pository.js'
import type { IPasswordService } from '../../domain/services/ipassword-service.js'
import type { ITokenService } from '../../domain/services/itoken-service.js'
import type { AuthDTO, SignInDTO } from '../dtos/auth.dtos.js'

export class SignInUseCase {
  constructor(
    private readonly _iauthRepo: IAuthRepository,
    private readonly _ipasswordSrv: IPasswordService,
    private readonly _itokenSrv: ITokenService
  ) {}

  execute = async (payload: SignInDTO): Promise<Result<AuthDTO, Error>> => {
    const { email, password } = payload

    const auth = await this._iauthRepo.findAuthByEmail(email)
    if (!auth) return failure(new Error('invalid credentials'))

    const isMatch = await this._ipasswordSrv.verifyPassword(auth.passwordValue, password)
    if (!isMatch) return failure(new Error('invalid credentials'))

    const accessToken = this._itokenSrv.createToken(auth.idValue, auth.emailValue, '1m')
    const refreshToken = this._itokenSrv.createToken(auth.idValue, auth.emailValue, '1h')

    return success({ accessToken, refreshToken })
  }
}
