const jwt = require("jsonwebtoken");
const { createCustomError } = require("../errors/custom-error");

const authenticate = (req, res, next) => {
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

module.exports = authenticate;
