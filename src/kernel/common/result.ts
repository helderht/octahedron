export type Result<S, F> = Success<S> | Failure<F>

export interface Success<S> {
  ok: true
  value: S
}

export interface Failure<F> {
  ok: false
  error: F
}

export const success = <S>(value: S): Result<S, never> => {
  return { ok: true, value }
}

export const failure = <F>(error: F): Result<never, F> => {
  return { ok: false, error }
}
