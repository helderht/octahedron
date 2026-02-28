import type { Request, Response } from 'express'
import type { SignUpUseCase } from '../../application/use-cases/sign-up-uc.js'
import type { UserInfoUseCase } from '../../application/use-cases/user-info-uc.js'
import { sendError, sendSuccess } from '../../../../infrastructure/helpers/http/http-response.js'

export class UserController {
  constructor(
    private readonly _signUpUC: SignUpUseCase,
    private readonly _userInfoUC: UserInfoUseCase
  ) {}

  signUp = async (req: Request, res: Response) => {
    const payload = req.body
    try {
      const signUpResult = await this._signUpUC.execute(payload)

      if (!signUpResult.ok) return sendError(res, [{ msg: signUpResult.error.message }], 400)

      return sendSuccess(res, { msg: 'created successfuly' }, 201)
    } catch (error) {
      return sendError(res, [{ msg: 'infrastructure unexpected error' }], 500)
    }
  }

  userInfo = async (req: Request, res: Response) => {
    const payload = req.auth
    if (!payload) return sendError(res, [{ msg: 'not found credentials' }], 401)

    const { id } = payload
    try {
      const meResult = await this._userInfoUC.execute(id)
      if (!meResult.ok) return sendError(res, [{ msg: meResult.error.message }], 404)

      sendSuccess(res, { user: meResult.value }, 200)
    } catch (error) {
      return sendError(res, [{ msg: 'infrastructure unexpected error' }], 500)
    }
  }
}
