const { pool } = require("./db");
const Project = {
  findAllProjects: async () => {
    const queryResult = await pool.query(
      "SELECT project_id,name,color,is_favorite,created_at,user_id FROM projects"
    );
    return queryResult.rows;
  },

  findProjectById: async (project_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM projects WHERE project_id = $1",
      [Number(project_id)]
    );
    return queryResult.rows;
  },

  createProject: async (body) => {
    const { name, color, is_favorite = false } = body;
    const queryResult = await pool.query(
      "INSERT INTO projects (name,color,is_favorite) VALUES ($1,$2,$3) RETURNING *",
      [name, color, is_favorite]
    );
    return queryResult.rows;
  },

  delete: async (project_id) => {
    const queryResult = await pool.query(
      "DELETE FROM projects WHERE project_id = $1 RETURNING *",
      [Number(project_id)]
    );
    return queryResult.rows;
  },

  update: async (body) => {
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
      return;
    }
    queryParams.push(Number(project_id));

    const queryText = `
      UPDATE projects
      SET ${setColumns.join(", ")}
      WHERE project_id = $${index}
      RETURNING *;
    `;

    const queryResult = await pool.query(queryText, queryParams);
    return queryResult.rows;
  },
};

module.exports = Project;
