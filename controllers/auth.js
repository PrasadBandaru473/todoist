const asyncWrapper = require("../middleware/asyncWrapper");
const bcrypt = require("bcrypt");
const { createCustomError } = require("../errors/custom-error");
const jwt = require("jsonwebtoken");
const Auth = require("../models/AuthModel");
const Project = require("../models/ProjectModel");

const register = asyncWrapper(async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const { user_id } = await Auth.CreateUser(name, email, hashedPassword);
  const defaultProject = await Project.createProject(user_id, {
    name: "Home",
    color: "#000000",
    is_favorite: true,
  });
  const user = await Auth.updateUser(defaultProject.project_id, user_id);
  res.status(201).json({
    message: "User registered successfully",
    user: user,
  });
});

const login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;
  const user = await Auth.GetUser(email);
  if (!user) {
    return next(createCustomError("Invalid email or password", 402));
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return next(createCustomError("Invalid email or password", 401));
  }
  const token = jwt.sign(
    {
      userId: user.user_id,
      defaultProjectId: user.default_project,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );
  res.status(200).json({ message: "Login successful", token });
});
module.exports = { register, login };
