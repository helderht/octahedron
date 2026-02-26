import type { Response } from 'express'
import type { ErrorResponse, SuccessResponse } from './http-response-dto.js'

export function sendSuccess<T>(
  res: Response<SuccessResponse<T>>,
  data: T,
  statusCode = 200
): Response {
  return res.status(statusCode).json({ data })
}

export function sendError(
  res: Response<ErrorResponse>,
  errors: Array<{ msg: string }>,
  statusCode = 400
): Response {
  return res.status(statusCode).json({ errors })
}
