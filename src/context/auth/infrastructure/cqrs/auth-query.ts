export const authQueries = {
  findAuthByEmail: `SELECT * FROM users WHERE email = $1`,
  findAuthById: `SELECT * FROM users WHERE id = $1`
}
