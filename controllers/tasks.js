const { pool } = require("../models/db");
const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");
const Models = require("../models/TaskModel");

const getAllTasks = asyncWrapper(async (req, res, next) => {
  let tasks = await Models.findAllTasks(req.query);
  return res.status(200).json({ status: "Success", data: tasks });
});

const getSingleTask = asyncWrapper(async (req, res, next) => {
  const { task_id } = req.params;
  const task = await Models.findTaskById(task_id);
  if (task.length === 0) {
    return next(createCustomError(`Task with id ${task_id} not found`, 404));
  }
  res.status(200).json({ status: "Success", data: task });
});

const createTask = asyncWrapper(async (req, res, next) => {
  const task = await Models.createTask(req.body);
  return res.status(200).json({ status: "Success", data: task });
});

const deleteTask = asyncWrapper(async (req, res, next) => {
  const task = await Models.delete(req.body, next);
  if (!task || task.length == 0) return;
  return res.status(200).json({ status: "Success", data: task });
});

const updateTask = asyncWrapper(async (req, res, next) => {
  const task = await Models.update(req.body, next);
  if (!task || task.length == 0) return;
  return res.status(200).json({ status: "Success", data: task });
});

module.exports = {
  getAllTasks,
  createTask,
  deleteTask,
  updateTask,
  getSingleTask,
};
