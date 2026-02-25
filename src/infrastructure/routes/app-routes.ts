import { Router } from 'express'
import { userRouter } from '../../context/user/infrastructure/routes/user-routes.js'

const appRouter = Router()
appRouter.get('/', (req, res) => res.status(200).json({ msg: 'root' }))
appRouter.use(userRouter)

export { appRouter }
