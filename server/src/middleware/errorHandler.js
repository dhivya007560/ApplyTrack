/**
 * Handles requests to undefined API routes.
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

/**
 * Centralized Express error-handling middleware.
 * Normalizes Mongoose, MongoDB connection, and custom errors into clean JSON responses.
 */
export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors;

  // Invalid MongoDB ObjectId (e.g., /api/applications/123)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid application ID format';
  }

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    errors = Object.values(err.errors).map((item) => item.message);
    message = errors[0] || 'Validation failed';
  }

  // MongoDB network / connection issues
  if (
    err.name === 'MongooseServerSelectionError' ||
    err.name === 'MongoNetworkError'
  ) {
    statusCode = 503;
    message = 'Database connection error. Please try again later.';
  }

  // Malformed JSON in request body
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON payload in request body';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};
