const { pool } = require("./db");
const { parseDateString } = require("../helper");
const Task = {
  findAllTasks: async (query) => {
    const projectId = query.project_id ? Number(query.project_id) : null;
    const formattedCreatedAt = query.created_at
      ? new Date(query.created_at)
      : null;
    const isCompleted =
      typeof query.is_completed !== "undefined"
        ? query.is_completed === "true"
        : null;
    const formattedDueDate = query.due_date
      ? parseDateString(`${query.due_date}T18:30:00Z`)
      : null;
    const values = [
      projectId,
      formattedCreatedAt,
      isCompleted,
      formattedDueDate,
    ];

    const queryResult = await pool.query(
      `SELECT task_id,content,description,is_completed,due_date::DATE,created_at,project_id FROM tasks
     WHERE ($1::INT IS NULL OR project_id = $1) AND
           ($2::DATE IS NULL OR created_at::DATE = $2) AND
           ($3::BOOLEAN IS NULL OR is_completed = $3) AND
           ($4::DATE IS NULL OR due_date::DATE = $4::DATE);`,
      values
    );
    return queryResult.rows;
  },

  findTaskById: async (task_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM tasks WHERE task_id = $1",
      [Number(task_id)]
    );
    console.log(queryResult);
    return queryResult.rows;
  },

  createTask: async (body) => {
    const { content, description, due_date } = body;
    const formattedDate = parseDateString(`${due_date}T18:30:00Z`);
    const queryResult = await pool.query(
      `INSERT INTO tasks (content, description, due_date)
      VALUES ($1,$2,TO_DATE($3, 'YYYY-MM-DD')) RETURNING *;`,
      [content, description, formattedDate]
    );
    return queryResult.rows;
  },

  delete: async (task_id) => {
    const queryResult = await pool.query(
      "DELETE FROM tasks WHERE task_id = $1 RETURNING *;",
      [task_id]
    );
    return queryResult.rows;
  },

  update: async (body) => {
    const { task_id, ...fieldsToUpdate } = body;
    const setColumns = [];
    const queryParams = [];
    let index = 1;
    const restrictedValues = ["task_id", "project_id", "created_at"];
    for (const [key, value] of Object.entries(fieldsToUpdate)) {
      if (value !== undefined && !restrictedValues.includes(key)) {
        setColumns.push(`${key} = $${index}`);
        queryParams.push(value);
        index++;
      }
    }
    if (setColumns.length === 0) {
      return;
    }
    queryParams.push(Number(task_id));

    const queryText = `
      UPDATE tasks
      SET ${setColumns.join(", ")}
      WHERE task_id = $${index}
      RETURNING *;
    `;

    const queryResult = await pool.query(queryText, queryParams);
    return queryResult.rows;
  },
};

module.exports = Task;
