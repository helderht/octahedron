import type { Response } from 'express'
import type { HttpResponse } from './http-response-dto.js'

export function sendSuccess<T>(
  res: Response<HttpResponse<T>>,
  data: T,
  statusCode = 200
): Response {
  return res.status(statusCode).json({ success: true, data })
}

export function sendError(
  res: Response<HttpResponse<null>>,
  errors: Array<{ msg: string }>,
  statusCode = 400
): Response {
  return res.status(statusCode).json({ success: false, errors })
}
