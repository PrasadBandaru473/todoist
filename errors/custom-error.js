class customAPIError extends Error {
  constructor(message, statuscode) {
    super(message);
    this.statuscode = statuscode;
  }
}

const createCustomError = (msg, statusCode) => {
  return new customAPIError(msg, statusCode);
};

module.exports = { createCustomError, customAPIError };
