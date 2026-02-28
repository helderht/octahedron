export interface IPasswordService {
  encryptPassword(password: string): Promise<string>
}
