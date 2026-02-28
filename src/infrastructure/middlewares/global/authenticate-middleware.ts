import type { NextFunction, Request, Response } from 'express'
import type { ITokenService } from '../../../context/user/domain/services/itoken-service.js'
import type { IUserRepository } from '../../../context/user/domain/repositories/iuser-repository.js'
import { sendError } from '../../helpers/http/http-response.js'

export const authenticate = (_tokenSrv: ITokenService, _userRepo: IUserRepository) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const { access_token, refresh_token } = req.cookies

    if (!access_token || !refresh_token)
      return sendError(res, [{ msg: 'not found credentials' }], 401)

    const decode = _tokenSrv.decodeToken(access_token)
    if (decode instanceof Error) return sendError(res, [{ msg: decode.message }], 401)

    const user = await _userRepo.infoUser(decode.id)
    if (!user) return sendError(res, [{ msg: 'user not found' }], 404)

    if (user.statusValue !== 'active') return sendError(res, [{ msg: 'user status inactive' }])

    req.auth = { ...decode, role: user.roleValue }
    next()
  }
}
