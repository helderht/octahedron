import { Router } from 'express'
import { UserController } from '../controllers/user-ctrl.js'
import { SignUpUseCase } from '../../application/use-cases/sign-up-uc.js'
import { UserRepositoryPG } from '../persistence/user-repo-pg.js'
import { IdServiceCrypto } from '../services/id-service-crypto.js'
import { PasswordServiceArgon2 } from '../services/password-service-crypt.js'
import { signUpValidation } from '../../../../infrastructure/middlewares/context/user/sign-up-middleware.js'
import { fieldsValidation } from '../../../../infrastructure/middlewares/global/fields-middleware.js'
import { UserInfoUseCase } from '../../application/use-cases/user-info-uc.js'
import { TokenServiceJWT } from '../services/token-service-jwt.js'
import { authenticate } from '../../../../infrastructure/middlewares/global/authenticate-middleware.js'

/* repositories */
const userRepoPG = new UserRepositoryPG()

/* services */
const idSrvCrypto = new IdServiceCrypto()
const passwordSrvArgon2 = new PasswordServiceArgon2()
const tokenSrv = new TokenServiceJWT()

/* use cases */
const signUpUC = new SignUpUseCase(userRepoPG, idSrvCrypto, passwordSrvArgon2)
const userInfoUC = new UserInfoUseCase(userRepoPG)

/* controller */
const userCtrl = new UserController(signUpUC, userInfoUC)

/* routes */
const userRouter = Router()
userRouter.post('/user/sign-up', signUpValidation, fieldsValidation, userCtrl.signUp)
userRouter.get('/user', authenticate(tokenSrv, userRepoPG), userCtrl.userInfo)

export { userRouter }
