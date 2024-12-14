const { body } = require("express-validator");

const registerValidationRules = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("username").notEmpty().withMessage("Username is required"),
];

// Validation rules for login
const loginValidationRules = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
];

module.exports = { registerValidationRules, loginValidationRules };
