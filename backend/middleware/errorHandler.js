function notFoundHandler(req, _res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.path}`);
  error.status = 404;
  next(error);
}

function errorHandler(error, _req, res, _next) {
  let status = error.status || error.statusCode || 500;
  let message = status >= 500 ? "An unexpected server error occurred" : error.message;
  let details = error.details;

  if (error.name === "ValidationError") {
    status = 400;
    message = "Invalid data";
    details = Object.values(error.errors).map(({ path, message: issue }) => ({ field: path, message: issue }));
  } else if (error.name === "CastError") {
    status = 400;
    message = "Invalid identifier";
  } else if (error.code === 11000) {
    status = 409;
    message = "A record with that value already exists";
  }

  const body = { success: false, message };
  if (details) body.errors = details;
  res.status(status).json(body);
}

module.exports = { errorHandler, notFoundHandler };
