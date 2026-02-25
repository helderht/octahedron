export interface IUserPasswordService {
  encryptPassword(password: string): Promise<string>
}
