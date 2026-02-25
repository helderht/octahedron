import { UserValueObject } from './user-vo.js'

const userRoles = ['operator', 'admin'] as const
export type UserRole = (typeof userRoles)[number]

export class Role extends UserValueObject<UserRole> {
  private constructor(value: UserRole) {
    super(value)
  }

  static create(value: UserRole): Role {
    if (!userRoles.includes(value)) throw new Error('invalid role')

    return new Role(value)
  }
}
