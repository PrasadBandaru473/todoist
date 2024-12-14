const { pool } = require("./db");
const Comment = {
  findAllComments: async () => {
    const queryResult = await pool.query(
      "SELECT comment_id,content,posted_at FROM comments"
    );
    return queryResult.rows;
  },

  findCommentById: async (comment_id) => {
    const queryResult = await pool.query(
      "SELECT * FROM comments WHERE comment_id = $1",
      [Number(comment_id)]
    );
    return queryResult.rows;
  },

  createComment: async (body) => {
    const { content, task_id, project_id } = body;
    const parentId = task_id ? task_id : project_id;
    const parentType = task_id ? "task_id" : "project_id";
    const queryResult = await pool.query(
      `INSERT INTO comments (content,${parentType}) VALUES ($1,$2) RETURNING *`,
      [content, parentId]
    );
    return queryResult.rows;
  },

  delete: async (comment_id) => {
    const queryResult = await pool.query(
      "DELETE FROM comments WHERE comment_id = $1 RETURNING *",
      [Number(comment_id)]
    );
    return queryResult.rows;
  },

  update: async (body) => {
    const { comment_id, content } = body;
    if (!content) {
      return;
    }

    const queryResult = await pool.query(
      "UPDATE comments SET content = $1 WHERE comment_id = $2 RETURNING *;",
      [content, comment_id]
    );
    return queryResult.rows;
  },
};

module.exports = Comment;
