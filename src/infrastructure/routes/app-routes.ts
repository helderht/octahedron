import { Router } from 'express'
import { userRouter } from '../../context/user/infrastructure/routes/user-routes.js'
import { authRouter } from '../../context/auth/infrastructure/routes/auth-routes.js'

const appRouter = Router()
appRouter.get('/', (req, res) => res.status(200).json({ msg: 'root' }))
appRouter.use(userRouter)
appRouter.use(authRouter)

export { appRouter }
