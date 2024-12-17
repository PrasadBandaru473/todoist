const { pool } = require("./db");
const User = {
  findAllUsers: async () => {
    const queryResult = await pool.query(
      "SELECT user_id,name,email FROM users"
    );
    return queryResult.rows[0];
  },

  findUserById: async (user_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [Number(user_id)]
    );
    return queryResult.rows[0];
  },

  create: async (body) => {
    const { name, email, role = "user" } = body;
    const queryResult = await pool.query(
      "INSERT INTO users (name,email,role) VALUES ($1,$2,$3) RETURNING *",
      [name, email, role]
    );
    return queryResult.rows[0];
  },

  delete: async (user_id) => {
    const queryResult = await pool.query(
      "DELETE FROM users WHERE user_id = $1 RETURNING *",
      [Number(user_id)]
    );
    return queryResult.rows[0];
  },

  update: async (body) => {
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
    return queryResult.rows[0];
  },
};

module.exports = User;
