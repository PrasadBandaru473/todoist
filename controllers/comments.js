const { pool } = require("../models/db");
const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");

const getAllComments = asyncWrapper(async (_, res) => {
  const queryResult = await pool.query("SELECT * FROM comments");
  const comments = queryResult.rows;
  return res.status(200).json({ status: "Success", data: comments });
});

const getSingleComment = asyncWrapper(async (req, res, next) => {
  const { comment_id } = req.params;
  if (!comment_id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query(
    "SELECT * FROM comments WHERE comment_id = $1",
    [Number(comment_id)]
  );
  if (queryResult.rowCount === 0) {
    return next(
      createCustomError(`Comment with id ${comment_id} not found`, 404)
    );
  }
  res.status(200).json({ status: "Success", data: queryResult.rows });
});

const createComment = asyncWrapper(async (req, res, next) => {
  const { content, task_id, project_id } = req.body;
  const parentId = task_id ? task_id : project_id;
  const parentType = task_id ? "task_id" : "project_id";
  const queryResult = await pool.query(
    `INSERT INTO comments (content,${parentType}) VALUES ($1,$2) RETURNING *`,
    [content, parentId]
  );
  const comments = queryResult.rows;
  return res.status(200).json({ status: "Success", data: comments });
});

const deleteComment = asyncWrapper(async (req, res, next) => {
  const { comment_id } = req.body;
  if (!comment_id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query(
    "DELETE FROM comments WHERE comment_id = $1 RETURNING *",
    [Number(comment_id)]
  );
  if (queryResult.rowCount === 1) {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  } else {
    return next(
      createCustomError(`Comment with id ${comment_id} is not found`, 404)
    );
  }
});

const updateComment = asyncWrapper(async (req, res, next) => {
  const { comment_id, content } = req.body;

  const queryText = `
      UPDATE comments
      SET content = $1
      WHERE comment_id = $2
      RETURNING *;
    `;

  const queryResult = await pool.query(queryText, [content, comment_id]);
  if (queryResult.rowCount === 0) {
    return next(
      createCustomError(`Comment with id ${comment_id} is not found`, 404)
    );
  }

  if (queryResult.rowCount === 0) {
    return next(
      createCustomError(`Comment with id ${comment_id} is not found`, 404)
    );
  } else {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  }
});

module.exports = {
  getAllComments,
  createComment,
  deleteComment,
  updateComment,
  getSingleComment,
};
