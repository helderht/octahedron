export const userQueries = {
  findUserByEmail: `SELECT * FROM users WHERE email = $1`,
  findUserById: `SELECT * FROM users WHERE id = $1`
}
