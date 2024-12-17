const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/auth");
const { registerSchema, loginSchema } = require("../validation/authValidation");
const validation = require("../middleware/validationMiddleware");
router.route("/register").post(validation(registerSchema), register);
router.route("/login").post(validation(loginSchema), login);
module.exports = router;
