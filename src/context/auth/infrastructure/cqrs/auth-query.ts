export const authQueries = {
  findAuthByEmail: `SELECT * FROM users WHERE email = $1`
}
