export const userCommands = {
  createUser: `INSERT INTO users (id, name, email, password, status, role, avatar, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`
}
