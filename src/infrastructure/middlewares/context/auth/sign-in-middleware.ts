import { body } from 'express-validator'

export const signInValidation = [
  body('email').trim().isEmail(),
  body('password').trim().isLength({ min: 5 })
]
