const { createCustomError } = require("../errors/custom-error");
const { pool } = require("../models/db");

const Auth = {
  CreateUser: async (name, email, hashedPassword) => {
    const existingUser = await pool.query(
      "SELECT user_id FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      throw createCustomError("Email already exists", 409);
    }
    const queryResult = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING user_id",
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

  updateUser: async (defaultProjectId, userId) => {
    const result = await pool.query(
      `UPDATE users SET default_project = $1 WHERE user_id = $2 RETURNING user_id, name, email,default_project`,
      [defaultProjectId, userId]
    );
    return result.rows[0];
  },
};

module.exports = Auth;
