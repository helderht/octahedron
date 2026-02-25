import { UserValueObject } from './user-vo.js'

export class Email extends UserValueObject<string> {
  private constructor(value: string) {
    super(value)
  }

  static create(value: string): Email {
    const pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    if (!pattern.test(value)) throw new Error('Invalid email format')

    return new Email(value)
  }
}
