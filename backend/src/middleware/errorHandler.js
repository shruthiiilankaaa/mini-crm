const AppError = require('../utils/AppError');

const errorHandler = (err, req, res, next) => {
  let status = 500;
  let code = 'INTERNAL_ERROR';
  let message = 'Something went wrong';
  let details;

  if (err instanceof AppError) {
    status = err.statusCode;
    code = err.code;
    message = err.message;
    details = err.details;
  } else {
    // unexpected error: log the real one, but don't show it to the client
    console.error(err);
  }

  const body = { success: false, error: { code, message } };
  if (details) body.error.details = details;

  res.status(status).json(body);
};

module.exports = errorHandler;