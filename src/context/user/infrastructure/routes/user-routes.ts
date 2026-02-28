import { Router } from 'express'
import { UserController } from '../controllers/user-ctrl.js'
import { SignUpUseCase } from '../../application/use-cases/sign-up-uc.js'
import { UserRepositoryPG } from '../persistence/user-repo-pg.js'
import { UserIdServiceCrypto } from '../services/user-id-service-crypto.js'
import { UserPasswordServiceArgon2 } from '../services/user-password-service-crypt.js'
import { signUpValidation } from '../../../../infrastructure/middlewares/context/user/sign-up-middleware.js'
import { fieldsValidation } from '../../../../infrastructure/middlewares/global/fields-middleware.js'
import { UserInfoUseCase } from '../../application/use-cases/user-info-uc.js'

/* repositories */
const userRepoPG = new UserRepositoryPG()

/* services */
const userIdSrvCrypto = new UserIdServiceCrypto()
const userPasswordSrvArgon2 = new UserPasswordServiceArgon2()

/* use cases */
const signUpUC = new SignUpUseCase(userRepoPG, userIdSrvCrypto, userPasswordSrvArgon2)
const userInfoUC = new UserInfoUseCase(userRepoPG)

/* controller */
const userCtrl = new UserController(signUpUC, userInfoUC)

/* routes */
const userRouter = Router()
userRouter.post('/user/sign-up', signUpValidation, fieldsValidation, userCtrl.signUp)
userRouter.get('/user/:id', userCtrl.userInfo)

export { userRouter }
