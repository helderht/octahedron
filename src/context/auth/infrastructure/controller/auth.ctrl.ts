import type { Request, Response } from 'express'
import type { SignInUseCase } from '../../application/use-cases/sign-in-uc.js'
import { sendError, sendSuccess } from '../../../../infrastructure/helpers/http/http-response.js'

export class AuthController {
  constructor(private readonly _signInUC: SignInUseCase) {}

  signIn = async (req: Request, res: Response) => {
    const payload = req.body

    try {
      const signInResult = await this._signInUC.execute(payload)

      if (!signInResult.ok) {
        res.clearCookie('access_token', { httpOnly: true, secure: false, sameSite: 'strict' })
        res.clearCookie('refresh_token', { httpOnly: true, secure: false, sameSite: 'strict' })
        return sendError(res, [{ msg: signInResult.error.message }])
      }

      res.cookie('access_token', signInResult.value.accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        maxAge: 1000 * 60
      })

      res.cookie('refresh_token', signInResult.value.refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        maxAge: 1000 * 60 * 60
      })
      return sendSuccess(res, { msg: 'successfuly authentication' })
    } catch (error) {
      return sendError(res, [{ msg: 'infraestructure uexpected error' }])
    }
  }
}
