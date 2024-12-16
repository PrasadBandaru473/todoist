const jwt = require("jsonwebtoken");
const { createCustomError } = require("../errors/custom-error");

const authenticateUser = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) {
    return next(createCustomError("Access denied. No token provided.", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return next(createCustomError("Invalid token", 401));
  }
};

const authenticateAdmin = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) {
    return next(createCustomError("Access denied. No token provided.", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    if (decoded.role === "admin") {
      next();
    } else {
      return next(createCustomError("Admin level access is required", 401));
    }
  } catch (error) {
    return next(createCustomError("Invalid token", 401));
  }
};

module.exports = { authenticateUser, authenticateAdmin };
