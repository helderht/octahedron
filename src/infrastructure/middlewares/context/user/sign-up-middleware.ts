import { body } from 'express-validator'

export const signUpValidation = [
  body('name').trim().isLength({ min: 5 }),
  body('email').trim().isEmail(),
  body('password').trim().isLength({ min: 5 })
]
