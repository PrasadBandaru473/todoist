const { pool } = require("../models/db");

const Auth = {
  CreateUser: async (name, email, hashedPassword) => {
    const queryResult = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING user_id, name, email",
      [name, email, hashedPassword]
    );
    return queryResult.rows[0];
  },

  GetUser: async (email) => {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return result.rows[0];
  },
};

module.exports = Auth;
