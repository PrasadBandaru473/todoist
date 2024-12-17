const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");
const Task = require("../models/TaskModel");

const getAllTasks = asyncWrapper(async (req, res, next) => {
  let tasks = await Task.findAllTasks(req.user.userId, req.query);
  if (tasks.length === 0) {
    return next(createCustomError(`No tasks are found`, 404));
  }
  return res.status(200).json({ status: "Success", data: tasks });
});

const getSingleTask = asyncWrapper(async (req, res, next) => {
  const { task_id } = req.params;
  const task = await Task.findTaskById(req.user.userId, task_id);
  if (task.length === 0) {
    return next(createCustomError(`Task with id ${task_id} not found`, 404));
  }
  res.status(200).json({ status: "Success", data: task });
});

const createTask = asyncWrapper(async (req, res, next) => {
  const task = await Task.createTask(req.user, req.body);
  return res.status(200).json({ status: "Success", data: task });
});

const deleteTask = asyncWrapper(async (req, res, next) => {
  const { task_id } = body;
  if (!task_id) {
    return next(createCustomError("Task id is required", 400));
  }
  const task = await Task.delete(req.user.userId, task_id);
  if (task.length === 0) {
    return next(
      createCustomError(`Task with id ${req.task_id} is not found`, 404)
    );
  }
  return res.status(200).json({ status: "Success", data: task });
});

const updateTask = asyncWrapper(async (req, res, next) => {
  if (!req.body.task_id) {
    return next(createCustomError("Task id is required", 400));
  }
  const task = await Task.update(req.user.userId, req.body);
  if (!task) {
    return next(createCustomError("No fields to update", 400));
  }
  if (task.length === 0) {
    return next(
      createCustomError(`Task with id ${req.body.task_id} is not found`, 404)
    );
  }
  return res.status(200).json({ status: "Success", data: task });
});

module.exports = {
  getAllTasks,
  createTask,
  deleteTask,
  updateTask,
  getSingleTask,
};
