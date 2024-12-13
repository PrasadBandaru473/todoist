const { createCustomError } = require("../errors/custom-error");

const validation = (schema) => async (req, res, next) => {
  const body = req.body;
  try {
    await schema.validate(body);
    next();
  } catch (error) {
    return next(createCustomError(error.message, 400));
  }
};

module.exports = validation;
