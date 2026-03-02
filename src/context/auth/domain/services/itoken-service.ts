export interface ITokenService {
  createToken(id: string, email: string, exp: string): string
  decodeToken(token: string): { id: string; email: string } | Error
}
