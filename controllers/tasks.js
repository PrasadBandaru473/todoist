const { pool } = require("../models/db");
const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");

const getAllTasks = asyncWrapper(async (_, res) => {
  const queryResult = await pool.query("select * from tasks");
  const tasks = queryResult.rows;
  return res.status(200).json({ status: "Success", data: tasks });
});

const createTask = asyncWrapper(async (req, res, next) => {
  const { content, description, due_date } = req.body;
  const queryResult = await pool.query(
    "INSERT INTO tasks (content,description,due_date) VALUES ($1,$2,$3) RETURNING *",
    [content, description, due_date]
  );
  const tasks = queryResult.rows;
  return res.status(200).json({ status: "Success", data: tasks });
});

const deleteTask = asyncWrapper(async (req, res, next) => {
  const { id } = req.body;
  if (!id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query("DELETE FROM tasks WHERE task_id = $1", [
    Number(id),
  ]);
  if (queryResult.rowCount === 1) {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  } else {
    return next(createCustomError(`Task with id ${id} is not found`, 404));
  }
});

const updateTask = asyncWrapper(async (req, res, next) => {
  const { id, content, description, due_date, is_completed } = req.body;
  if (!id) {
    return next(createCustomError("Id is required", 400));
  }
  const setColumns = [];
  const queryParams = [];
  let index = 1;
  if (content) {
    setColumns.push(`content = $${index}`);
    queryParams.push(content);
    index++;
  }

  if (description) {
    setColumns.push(`description = $${index}`);
    queryParams.push(description);
    index++;
  }

  if (due_date) {
    setColumns.push(`due_date = $${index}`);
    queryParams.push(due_date);
    index++;
  }

  if (is_completed) {
    setColumns.push(`is_completed = $${index}`);
    queryParams.push(is_completed);
    index++;
  }

  queryParams.push(id);

  if (setColumns.length === 0) {
    return next(createCustomError("No fields to update", 400));
  }

  const queryText = `
      UPDATE tasks
      SET ${setColumns.join(", ")}
      WHERE task_id = $${index}
      RETURNING *;
    `;

  const queryResult = await pool.query(queryText, queryParams);
  if (queryResult.rowCount === 0) {
    return next(createCustomError(`Task with id ${id} is not found`, 404));
  }

  if (queryResult.rowCount === 0) {
    return next(createCustomError(`Task with id ${id} is not found`, 404));
  } else {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  }
});

module.exports = { getAllTasks, createTask, deleteTask, updateTask };
