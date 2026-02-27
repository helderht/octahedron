export interface IPasswordService {
  verifyPassword(hash: string, password: string): Promise<boolean>
}
