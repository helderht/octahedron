import { Router } from 'express'
import { AuthController } from '../controller/auth.controller.js'
import { SignInUseCase } from '../../application/use-cases/sign-in-uc.js'
import { AuthRepositoryPG } from '../persistence/auth-repository-pg.js'
import { PasswordServiceArgon2 } from '../services/password-service-argon2.js'
import { TokenServiceJWT } from '../services/token-service-jwt.js'
import { signInValidation } from '../../../../infrastructure/middlewares/context/auth/sign-in-middleware.js'
import { fieldsValidation } from '../../../../infrastructure/middlewares/global/fields-middleware.js'

/* repositories */
const authRepo = new AuthRepositoryPG()

/* services */
const passwordSrv = new PasswordServiceArgon2()
const tokenSrv = new TokenServiceJWT()

/* use cases */
const signInUC = new SignInUseCase(authRepo, passwordSrv, tokenSrv)

/* controller */
const authCtrl = new AuthController(signInUC)

/* routes */
const authRouter = Router()
authRouter.post('/auth/sign-in', signInValidation, fieldsValidation, authCtrl.signIn)

export { authRouter }
