export interface SuccessResponse<T> {
  data: T
}

export interface ErrorResponse {
  errors: Array<{ msg: string }>
}
