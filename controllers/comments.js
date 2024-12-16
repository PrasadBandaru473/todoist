const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");
const Comment = require("../models/CommentModel");
const getAllComments = asyncWrapper(async (req, res) => {
  const comments = await Comment.findAllComments(req.user.userId);
  return res.status(200).json({ status: "Success", data: comments });
});

const getSingleComment = asyncWrapper(async (req, res, next) => {
  const { comment_id } = req.params;
  const comment = await Comment.findCommentById(req.user.userId,comment_id);
  if (comment.length === 0) {
    return next(
      createCustomError(`Comment with id ${comment_id} not found`, 404)
    );
  }
  res.status(200).json({ status: "Success", data: comment });
});

const createComment = asyncWrapper(async (req, res) => {
  const comment = await Comment.createComment(req.user.userId,req.body);
  return res.status(200).json({ status: "Success", data: comment });
});

const deleteComment = asyncWrapper(async (req, res, next) => {
  const { comment_id } = req.body;
  if (!comment_id) {
    return next(createCustomError("Id is required", 400));
  }
  const comment = await Comment.delete(req.user.userId,comment_id);
  if (comment.length === 1) {
    return res.status(200).json({ status: "Success", data: comment });
  } else {
    return next(
      createCustomError(`Comment with id ${comment_id} is not found`, 404)
    );
  }
});

const updateComment = asyncWrapper(async (req, res, next) => {
  if (!req.body.comment_id) {
    return next(createCustomError("Task id is required", 400));
  }
  const comment = await Comment.update(req.user.userId,req.body);
  if (!comment) {
    return next(createCustomError("No fields to update", 400));
  }
  if (comment.length === 0) {
    return next(
      createCustomError(`Task with id ${req.body.comment_id} is not found`, 404)
    );
  }
  return res.status(200).json({ status: "Success", data: comment });
});

module.exports = {
  getAllComments,
  createComment,
  deleteComment,
  updateComment,
  getSingleComment,
};
