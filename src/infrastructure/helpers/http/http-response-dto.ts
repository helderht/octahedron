export interface HttpResponse<T> {
  success: boolean
  data?: T
  errors?: Array<{ msg: string }>
}
