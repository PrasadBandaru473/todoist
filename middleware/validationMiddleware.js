const { createCustomError } = require("../errors/custom-error");

const validation = (schema) => async (req, res, next) => {
  const body = req.body;

  try {
    const result = await schema.validate(body);
    console.log(result);
    next();
  } catch (error) {
    return next(createCustomError(`please provide valid inputs`, 500));
  }
};

module.exports = validation;
