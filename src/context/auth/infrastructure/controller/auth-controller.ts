import type { Request, Response } from 'express'
import type { SignInUseCase } from '../../application/use-cases/sign-in-uc.js'
import type { RefreshUseCase } from '../../application/use-cases/refresh-uc.js'
import { sendError, sendSuccess } from '../../../../infrastructure/helpers/http/http-response.js'

export class AuthController {
  constructor(
    private readonly _signInUC: SignInUseCase,
    private readonly _refreshUC: RefreshUseCase
  ) {}

  signIn = async (req: Request, res: Response) => {
    const payload = req.body

    try {
      const signInResult = await this._signInUC.execute(payload)

      if (!signInResult.ok) {
        res.clearCookie('access_token', { httpOnly: true, secure: false, sameSite: 'strict' })
        res.clearCookie('refresh_token', { httpOnly: true, secure: false, sameSite: 'strict' })
        return sendError(res, [{ msg: signInResult.error.message }], 401)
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
      return sendSuccess(res, { msg: 'successfuly authentication' }, 200)
    } catch (error) {
      return sendError(res, [{ msg: 'infraestructure uexpected error' }], 500)
    }
  }

  session = async (req: Request, res: Response) => {
    const payload = req.auth
    if (!payload) return sendError(res, [{ msg: 'access denied' }], 400)

    sendSuccess(res, { authenticate: true, msg: 'access allowed' }, 200)
  }

  refresh = (req: Request, res: Response) => {
    const payload = req.cookies.refresh_token

    try {
      if (!payload) return sendError(res, [{ msg: 'not found credentials' }], 400)

      const refreshResult = this._refreshUC.execute(payload)
      if (!refreshResult.ok) {
        res.clearCookie('refresh_token')
        res.clearCookie('access_token')

        return sendError(res, [{ msg: refreshResult.error.message }], 400)
      }

      res.cookie('access_token', refreshResult.value, {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        maxAge: 1000 * 60
      })
      return sendSuccess(res, { msg: 'refresh successfuly' }, 200)
    } catch (error) {
      return sendError(res, [{ msg: 'infaestructure unexpected error' }], 500)
    }
  }
}
