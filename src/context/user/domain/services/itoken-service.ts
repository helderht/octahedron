export interface ITokenService {
  decodeToken(token: string): { id: string; email: string } | Error
}
