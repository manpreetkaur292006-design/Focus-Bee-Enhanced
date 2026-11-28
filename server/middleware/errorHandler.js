const logger = require("../utils/logger");

const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// Turns different kinds of errors into one clean JSON format.
const translate = (err) => {
  if (err.name === "ValidationError") {
    return {
      status: 400,
      message: Object.values(err.errors).map((e) => e.message).join(", "),
    };
  }
  if (err.name === "CastError") {
    return { status: 400, message: `Invalid value for ${err.path}` };
  }
  if (err.code === 11000) {
    return { status: 409, message: "That value is already in use" };
  }
  if (err.name === "JsonWebTokenError") {
    return { status: 401, message: "Invalid token, please log in again" };
  }
  if (err.name === "TokenExpiredError") {
    return { status: 401, message: "Session expired, please log in again" };
  }
  if (err.type === "entity.parse.failed") {
    return { status: 400, message: "Request body is not valid JSON" };
  }
  return {
    status: err.statusCode || 500,
    message: err.message || "Something went wrong on the server",
  };
};

const errorHandler = (err, req, res, next) => {
  const { status, message } = translate(err);

  logger.error(`${req.method} ${req.originalUrl} -> ${status}: ${message}`);

  res.status(status).json({
    success: false,
    message:
      status === 500 && process.env.NODE_ENV === "production"
        ? "Something went wrong on the server"
        : message,
  });
};

module.exports = { notFound, errorHandler };
