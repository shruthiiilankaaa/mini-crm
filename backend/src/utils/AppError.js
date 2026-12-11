class AppError extends Error {
  constructor(statusCode, code, message, details = undefined) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true; // marks expected errors, as opposed to bugs
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;