export abstract class UserValueObject<T> {
  protected readonly value: T

  constructor(value: T) {
    this.value = value
    Object.freeze(this)
  }

  public getValue(): T {
    return this.value
  }

  public equals(vo: UserValueObject<T>): boolean {
    return this.value === vo.value
  }
}
