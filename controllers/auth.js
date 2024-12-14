const asyncWrapper = require("../middleware/asyncWrapper");
const bcrypt = require("bcrypt");
const { createCustomError } = require("../errors/custom-error");
const jwt = require("jsonwebtoken");
const Auth = require("../models/AuthModel");

const register = asyncWrapper(async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await Auth.CreateUser(name, email, hashedPassword);
  res.status(201).json({
    message: "User registered successfully",
    user: result,
  });
});

const login = asyncWrapper(async (req, res) => {
  const { email, password } = req.body;
  const user = await Auth.GetUser(email);
  if (!user) {
    return next(createCustomError("Invalid email or password", 402));
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return next(createCustomError("Invalid email or password", 401));
  }
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.status(200).json({ message: "Login successful", token });
  
});
module.exports = { register, login };
