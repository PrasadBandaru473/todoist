const { pool } = require("../models/db");
const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");
const Project = require("../models/ProjectModel");
const getAllProjects = asyncWrapper(async (req, res) => {
  const projects = await Project.findAllProjects(req.user.userId);
  return res.status(200).json({ status: "Success", data: projects });
});

const getSingleProject = asyncWrapper(async (req, res, next) => {
  const { project_id } = req.params;
  const project = await Project.findProjectById(req.user.userId, project_id);
  if (!project) {
    return next(
      createCustomError(`Project with id ${project_id} not found`, 404)
    );
  }
  res.status(200).json({ status: "Success", data: project });
});

const createProject = asyncWrapper(async (req, res) => {
  const project = await Project.createProject(req.user.userId, req.body);
  return res.status(200).json({ status: "Success", data: project });
});

const deleteProject = asyncWrapper(async (req, res, next) => {
  const { project_id } = req.body;
  if (!project_id) {
    return next(createCustomError("Id is required", 400));
  }
  if (project_id === req.user.defaultProjectId) {
    return next(
      createCustomError("Forbidden: Cannot delete default project", 403)
    );
  }
  const project = await Project.delete(req.user.userId, project_id);
  if (project) {
    return res.status(200).json({ status: "Success", data: project });
  } else {
    return next(
      createCustomError(`Project with id ${project_id} is not found`, 404)
    );
  }
});

const updateProject = asyncWrapper(async (req, res, next) => {
  if (!req.body.project_id) {
    return next(createCustomError("Project id is required", 400));
  }
  const project = await Project.update(req.user.userId, req.body);
  if (project === null) {
    return next(createCustomError("No fields to update", 400));
  }
  if (!project || project.length === 0) {
    return next(
      createCustomError(
        `Project with id ${req.body.project_id} is not found`,
        404
      )
    );
  }
  return res.status(200).json({ status: "Success", data: project });
});

module.exports = {
  getAllProjects,
  createProject,
  deleteProject,
  updateProject,
  getSingleProject,
};
