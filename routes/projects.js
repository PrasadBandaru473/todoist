const express = require("express");
const router = express.Router();
const validation = require("../middleware/validationMiddleware");
const {
  createProjectSchema,
  updateProjectSchema,
} = require("../validation/projectValidation");

const {
  getAllProjects,
  createProject,
  deleteProject,
  updateProject,
  getSingleProject,
} = require("../controllers/projects");

router
  .route("/")
  .get(getAllProjects)
  .post(validation(createProjectSchema), createProject)
  .delete(deleteProject)
  .put(validation(updateProjectSchema), updateProject);

router.route("/:project_id").get(getSingleProject);

module.exports = router;
