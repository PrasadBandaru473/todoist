const { pool } = require("./db");
const { parseDateString } = require("../helper");
const { createCustomError } = require("../errors/custom-error");
const Project = require("./ProjectModel");
const Task = {
  findAllTasks: async (user_id, query) => {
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
      user_id,
    ];

    const queryResult = await pool.query(
      `SELECT task_id,content,description,is_completed,due_date::DATE,created_at,project_id,parent_task_id FROM tasks
     WHERE ($1::INT IS NULL OR project_id = $1) AND
           ($2::DATE IS NULL OR created_at::DATE = $2) AND
           ($3::BOOLEAN IS NULL OR is_completed = $3) AND
           ($4::DATE IS NULL OR due_date::DATE = $4::DATE) AND
           user_id = $5;`,
      values
    );
    return queryResult.rows[0];
  },

  findTaskById: async (user_id, task_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM tasks WHERE task_id = $1 AND user_id = $2",
      [Number(task_id), user_id]
    );
    return queryResult.rows[0];
  },

  createTask: async (user, body) => {
    const { content, description, due_date, project_id, parent_task_id } = body;
    const formattedDate = parseDateString(`${due_date}T18:30:00Z`);
    const values = [content, description, formattedDate, user.userId];

    if (project_id) {
      const project = await Project.findProjectById(user.userId, project_id);
      if (project.project_id) {
        values.push(project_id);
      } else {
        throw createCustomError("Project does not exist", 404);
      }
    } else {
      values.push(user.defaultProjectId);
    }

    let parent_task_key = "";
    let parent_task_placeHolder = "";
    if (parent_task_id) {
      const parent_task = await Task.findTaskById(user.userId, parent_task_id);
      if (parent_task.task_id) {
        parent_task_key = ",parent_task_id";
        parent_task_placeHolder = ",$6";
        values.push(parent_task_id);
      } else {
        throw createCustomError("Parent Task does not exist", 404);
      }
    }

    const queryResult = await pool.query(
      `INSERT INTO tasks (content, description, due_date,user_id,project_id${parent_task_key})
      VALUES ($1,$2,TO_DATE($3, 'YYYY-MM-DD'),$4,$5${parent_task_placeHolder}) RETURNING *;`,
      values
    );
    return queryResult.rows[0];
  },

  delete: async (user_id, task_id) => {
    const queryResult = await pool.query(
      "DELETE FROM tasks WHERE task_id = $1 AND user_id = $2 RETURNING *;",
      [task_id, user_id]
    );
    return queryResult.rows[0];
  },

  update: async (user_id, body) => {
    const { task_id, ...fieldsToUpdate } = body;
    const setColumns = [];
    const queryParams = [];
    let index = 1;
    const restrictedValues = [
      "task_id",
      "project_id",
      "created_at",
      "parent_task_id",
    ];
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
    queryParams.push(user_id);
    index++;
    const queryText = `
      UPDATE tasks
      SET ${setColumns.join(", ")}
      WHERE task_id = $${index - 1}
      AND user_id = $${index}
      RETURNING *;
    `;

    const queryResult = await pool.query(queryText, queryParams);
    return queryResult.rows[0];
  },
};

module.exports = Task;
