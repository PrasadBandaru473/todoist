const { pool } = require("./db");
const User = {
  findAllUsers: async () => {
    const queryResult = await pool.query(
      "SELECT user_id,name,email FROM users"
    );
    return queryResult.rows;
  },

  findUserById: async (user_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [Number(user_id)]
    );
    return queryResult.rows;
  },

  createUser: async (body) => {
    const { name, email } = body;
    const queryResult = await pool.query(
      "INSERT INTO users (name,email) VALUES ($1,$2) RETURNING *",
      [name, email]
    );
    return queryResult.rows;
  },

  delete: async (user_id) => {
    const queryResult = await pool.query(
      "DELETE FROM users WHERE user_id = $1 RETURNING *",
      [Number(user_id)]
    );
    return queryResult.rows;
  },

  update: async (body, next) => {
    const { user_id, ...fieldsToUpdate } = body;
    const setColumns = [];
    const queryParams = [];
    let index = 1;

    for (const [key, value] of Object.entries(fieldsToUpdate)) {
      if (value !== undefined) {
        setColumns.push(`${key} = $${index}`);
        queryParams.push(value);
        index++;
      }
    }
    if (setColumns.length == 0) {
      return;
    }
    queryParams.push(Number(user_id));

    const queryText = `
      UPDATE users
      SET ${setColumns.join(", ")}
      WHERE user_id = $${index}
      RETURNING *;
    `;

    const queryResult = await pool.query(queryText, queryParams);
    return queryResult.rows;
  },
};

module.exports = User;
