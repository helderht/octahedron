import { UserValueObject } from './user-vo.js'

const userStatus = ['active', 'inactive'] as const
export type UserStatus = (typeof userStatus)[number]

export class Status extends UserValueObject<UserStatus> {
  private constructor(value: UserStatus) {
    super(value)
  }

  static create(value: UserStatus): Status {
    if (!userStatus.includes(value)) throw new Error('status invalid')

    return new Status(value)
  }
}
