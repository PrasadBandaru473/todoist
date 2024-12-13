const express = require("express");
const router = express.Router();
const validation = require("../middleware/validationMiddleware");
const {
  createUserSchema,
  updateUserSchema,
} = require("../validation/taskValidation");

const {
  getAllUsers,
  createUser,
  deleteUser,
  updateUser,
  getSingleUser,
} = require("../controllers/users");

router
  .route("/")
  .get(getAllUsers)
  .post(validation(createUserSchema), createUser)
  .delete(deleteUser)
  .put(validation(updateUserSchema), updateUser);

router.route("/:user_id").get(getSingleUser);

module.exports = router;
