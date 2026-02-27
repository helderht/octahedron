export interface ITokenService {
  createToken(id: string, email: string, exp: string): string
}
