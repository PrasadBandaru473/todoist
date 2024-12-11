const express = require("express");
const router = express.Router();
const validation = require("../middleware/validationMiddleware");
const {
  createTaskSchema,
  updateTaskSchema,
} = require("../validation/taskValidation");

const {
  getAllTasks,
  createTask,
  deleteTask,
  updateTask,
} = require("../controllers/tasks");

router
  .route("/")
  .get(getAllTasks)
  .post(validation(createTaskSchema), createTask)
  .delete(deleteTask)
  .put(validation(updateTaskSchema), updateTask);

module.exports = router;
