function errorHandler(err, req, res, next) {
  console.error(err);

  let status = 500;
  let message = "Internal Server Error";

  if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
    status = 400;
    message = err.errors.map(e => e.message).join(", ");
  }

  if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Token expired";
  }

  if (err.status) {
    status = err.status;
    message = err.message;
  }

  res.status(status).json({ message });
}

module.exports = errorHandler;