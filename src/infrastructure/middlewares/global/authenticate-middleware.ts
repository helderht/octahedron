import type { NextFunction, Request, Response } from 'express'
import type { ITokenService } from '../../../context/user/domain/services/itoken-service.js'
import type { IAuthRepository } from '../../../context/auth/domain/repositories/iauth-repository.js'
import { sendError } from '../../helpers/http/http-response.js'

export const authenticate = (_itokenSrv: ITokenService, _iauthRepo: IAuthRepository) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const { access_token, refresh_token } = req.cookies

    if (!access_token || !refresh_token)
      return sendError(res, [{ msg: 'not found credentials' }], 401)

    const decode = _itokenSrv.decodeToken(access_token)
    if (decode instanceof Error) return sendError(res, [{ msg: decode.message }], 401)

    const auth = await _iauthRepo.findAuthById(decode.id)
    if (!auth) return sendError(res, [{ msg: 'user not found' }], 404)

    if (auth.statusValue !== 'active') return sendError(res, [{ msg: 'user status inactive' }])

    req.auth = { ...decode, role: auth.roleValue }
    next()
  }
}
