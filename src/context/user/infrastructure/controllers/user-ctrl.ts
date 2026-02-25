import type { Request, Response } from 'express'
import type { SignUpUseCase } from '../../application/use-cases/sign-up-uc.js'
import { sendError, sendSuccess } from '../../../../infrastructure/helpers/http/http-response.js'

export class UserController {
  constructor(private readonly _signUpUC: SignUpUseCase) {}

  signUp = async (req: Request, res: Response) => {
    const payload = req.body
    try {
      const signUpResult = await this._signUpUC.execute(payload)

      if (!signUpResult.ok) return sendError(res, [{ msg: signUpResult.error.message }], 400)

      return sendSuccess(res, { msg: 'created successfuly' }, 201)
    } catch (error) {
      return sendError(res, [{ msg: 'infrastructure unexpected error' }], 400)
    }
  }
}
