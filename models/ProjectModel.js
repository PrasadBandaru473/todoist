const { pool } = require("./db");
const Project = {
  findAllProjects: async (userId) => {
    const queryResult = await pool.query(
      "SELECT project_id,name,color,is_favorite,created_at FROM projects WHERE user_id = $1",
      [userId]
    );
    return queryResult.rows;
  },

  findProjectById: async (userId, project_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM projects WHERE project_id = $1 AND user_id = $2",
      [Number(project_id), userId]
    );
    return queryResult.rows[0];
  },

  createProject: async (userId, body) => {
    const { name, color, is_favorite = false } = body;
    const queryResult = await pool.query(
      "INSERT INTO projects (name,color,is_favorite,user_id) VALUES ($1,$2,$3,$4) RETURNING *",
      [name, color, is_favorite, userId]
    );
    return queryResult.rows[0];
  },

  delete: async (userId, project_id) => {
    const queryResult = await pool.query(
      "DELETE FROM projects WHERE project_id = $1 AND user_id = $2 RETURNING *",
      [Number(project_id), userId]
    );
    return queryResult.rows[0];
  },

  update: async (userId, body) => {
    const { project_id, ...fieldsToUpdate } = body;
    const restrictedValues = ["user_id", "created_at"];
    const setColumns = [];
    const queryParams = [];
    let index = 1;

    for (const [key, value] of Object.entries(fieldsToUpdate)) {
      if (value !== undefined && !restrictedValues.includes(key)) {
        setColumns.push(`${key} = $${index}`);
        queryParams.push(value);
        index++;
      }
    }
    if (setColumns.length == 0) {
      return null;
    }
    queryParams.push(Number(project_id));
    queryParams.push(userId);
    index += 1;
    const queryText = `
      UPDATE projects
      SET ${setColumns.join(", ")}
      WHERE project_id = $${index - 1} AND user_id = $${index}
      RETURNING *;
    `;

    const queryResult = await pool.query(queryText, queryParams);
    return queryResult.rows[0];
  },
};

module.exports = Project;
