const { pool } = require("../models/db");
const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");

const getAllProjects = asyncWrapper(async (_, res) => {
  const queryResult = await pool.query("SELECT * FROM projects");
  const projects = queryResult.rows;
  return res.status(200).json({ status: "Success", data: projects });
});

const getSingleProject = asyncWrapper(async (req, res, next) => {
  const { project_id } = req.params;
  if (!project_id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query(
    "SELECT * FROM projects WHERE project_id = $1",
    [Number(project_id)]
  );
  if (queryResult.rowCount === 0) {
    return next(
      createCustomError(`Project with id ${project_id} not found`, 404)
    );
  }
  res.status(200).json({ status: "Success", data: queryResult.rows });
});

const createProject = asyncWrapper(async (req, res, next) => {
  const { name, color, is_favorite = false } = req.body;
  const queryResult = await pool.query(
    "INSERT INTO projects (name,color,is_favorite) VALUES ($1,$2,$3) RETURNING *",
    [name, color, is_favorite]
  );
  const projects = queryResult.rows;
  return res.status(200).json({ status: "Success", data: projects });
});

const deleteProject = asyncWrapper(async (req, res, next) => {
  const { project_id } = req.body;
  if (!project_id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query(
    "DELETE FROM projects WHERE project_id = $1 RETURNING *",
    [Number(project_id)]
  );
  if (queryResult.rowCount === 1) {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  } else {
    return next(
      createCustomError(`Project with id ${project_id} is not found`, 404)
    );
  }
});

const updateProject = asyncWrapper(async (req, res, next) => {
  const { project_id, name, color, is_favorite } = req.body;
  const setColumns = [];
  const queryParams = [];
  let index = 1;
  if (name) {
    setColumns.push(`name = $${index}`);
    queryParams.push(name);
    index++;
  }

  if (color) {
    setColumns.push(`color = $${index}`);
    queryParams.push(color);
    index++;
  }

  if (typeof is_favorite === "boolean") {
    setColumns.push(`is_favorite = $${index}`);
    queryParams.push(is_favorite);
    index++;
  }
  queryParams.push(project_id);

  if (setColumns.length === 0) {
    return next(createCustomError("No fields to update", 400));
  }

  const queryText = `
      UPDATE projects
      SET ${setColumns.join(", ")}
      WHERE project_id = $${index}
      RETURNING *;
    `;

  const queryResult = await pool.query(queryText, queryParams);
  if (queryResult.rowCount === 0) {
    return next(
      createCustomError(`Project with id ${project_id} is not found`, 404)
    );
  }

  if (queryResult.rowCount === 0) {
    return next(
      createCustomError(`Project with id ${project_id} is not found`, 404)
    );
  } else {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  }
});

module.exports = {
  getAllProjects,
  createProject,
  deleteProject,
  updateProject,
  getSingleProject,
};
