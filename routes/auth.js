const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/auth");
const {
  loginValidationRules,
  registerValidationRules,
} = require("../validation/authValidation");
router.route("/register").post(registerValidationRules, register);
router.route("/login").post(loginValidationRules, login);
module.exports = router;
