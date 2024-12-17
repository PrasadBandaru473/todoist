const { customAPIError } = require("../errors/custom-error");
const logger = require("../logger");

const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof customAPIError) {
    logger.error(`Custom Error: ${err.message}`, { stack: err.stack });
    return res.status(err.statuscode).json({ msg: err.message });
  }

  logger.error("Unhandled Exception", {
    message: err.message,
    stack: err.stack,
  });

  return res.status(500).json({
    msg: "Something went wrong, please try again later.",
    ...(process.env.NODE_ENV === "development" && { error: err.message }),
  });
};

module.exports = errorHandlerMiddleware;
