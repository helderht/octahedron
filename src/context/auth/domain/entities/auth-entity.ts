export class Auth {
  private constructor(
    private readonly _id: string,
    private readonly _email: string,
    private readonly _password: string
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

  static create(auth: { id: string; email: string; password: string }) {
    return new Auth(auth.id, auth.email, auth.password)
  }
}
