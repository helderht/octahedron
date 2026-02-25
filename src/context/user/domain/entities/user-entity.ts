import { Email } from '../value-objects/email-vo.js'
import { Role, type UserRole } from '../value-objects/role-vo.js'
import { Status, type UserStatus } from '../value-objects/status-vo.js'

export class User {
  private constructor(
    public readonly _id: string,
    public readonly _name: string,
    public readonly _email: Email,
    public readonly _password: string,
    public readonly _status: Status,
    public readonly _role: Role,
    public readonly _avatar: string,
    public readonly _createdAt: Date
  ) {
    Object.freeze(this)
  }

  get idValue(): string {
    return this._id
  }

  get nameValue(): string {
    return this._name
  }

  get emailValue(): string {
    return this._email.getValue()
  }

  get passwordValue(): string {
    return this._password
  }

  get statusValue(): string {
    return this._status.getValue()
  }

  get roleValue(): string {
    return this._role.getValue()
  }

  get avatarValue(): string {
    return this._avatar
  }

  get createdAtValue(): Date {
    return this._createdAt
  }

  static create(user: {
    id: string
    name: string
    email: string
    password: string
    status: UserStatus
    role: UserRole
    avatar: string
    createdAt: Date
  }) {
    return new User(
      user.id,
      user.name,
      Email.create(user.email),
      user.password,
      Status.create(user.status),
      Role.create(user.role),
      user.avatar,
      user.createdAt
    )
  }
}
