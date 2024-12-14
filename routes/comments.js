const express = require("express");
const router = express.Router();
const validation = require("../middleware/validationMiddleware");
const {
  createCommentSchema,
  updateCommentSchema,
} = require("../validation/commentValidation");

const {
  getAllComments,
  createComment,
  deleteComment,
  updateComment,
  getSingleComment,
} = require("../controllers/comments");

router
  .route("/")
  .get(getAllComments)
  .post(validation(createCommentSchema), createComment)
  .delete(deleteComment)
  .put(validation(updateCommentSchema), updateComment);

router.route("/:comment_id").get(getSingleComment);

module.exports = router;
