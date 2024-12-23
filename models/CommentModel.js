const { createCustomError } = require("../errors/custom-error");
const { pool } = require("./db");
const Project = require("./ProjectModel");
const Task = require("./TaskModel");
const Comment = {
  findAllComments: async (userId) => {
    const queryResult = await pool.query(
      "SELECT comment_id,content,posted_at FROM comments WHERE user_id = $1",
      [userId]
    );
    return queryResult.rows;
  },

  findCommentById: async (userId, comment_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM comments WHERE comment_id = $1 AND user_id = $2",
      [Number(comment_id), userId]
    );
    return queryResult.rows;
  },

  createComment: async (userId, body) => {
    const { content, task_id, project_id } = body;
    const parentId = task_id || project_id;
    const parentType = task_id ? "task_id" : "project_id";
    const parentTask = await Task.findTaskById(userId, parentId);
    const parentProject = await Project.findProjectById(userId, parentId);
    if (!parentTask && !parentProject) {
      throw createCustomError("Parent does not exist", 404);
    }
    const queryResult = await pool.query(
      `INSERT INTO comments (content,${parentType},user_id) VALUES ($1,$2,$3) RETURNING *`,
      [content, parentId, userId]
    );
    return queryResult.rows;
  },

  delete: async (userId, comment_id) => {
    const queryResult = await pool.query(
      "DELETE FROM comments WHERE comment_id = $1 AND user_id = $2 RETURNING *",
      [Number(comment_id), userId]
    );
    return queryResult.rows[0];
  },

  update: async (userId, body) => {
    const { comment_id, content } = body;
    if (!content) {
      return;
    }

    const queryResult = await pool.query(
      "UPDATE comments SET content = $1 WHERE comment_id = $2 AND user_id = $3 RETURNING *;",
      [content, comment_id, userId]
    );
    return queryResult.rows;
  },
};

module.exports = Comment;
