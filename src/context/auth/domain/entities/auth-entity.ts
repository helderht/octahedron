export class Auth {
  private constructor(
    private readonly _id: string,
    private readonly _email: string,
    private readonly _password: string,
    private readonly _status: string,
    private readonly _role: string
  ) {
    Object.freeze(this)
  }

  get idValue(): string {
    return this._id
  }

  get emailValue(): string {
    return this._email
  }

  get passwordValue(): string {
    return this._password
  }

  get statusValue(): string {
    return this._status
  }
  get roleValue(): string {
    return this._role
  }

  static create(auth: {
    id: string
    email: string
    password: string
    status: string
    role: string
  }) {
    return new Auth(auth.id, auth.email, auth.password, auth.status, auth.role)
  }
}
