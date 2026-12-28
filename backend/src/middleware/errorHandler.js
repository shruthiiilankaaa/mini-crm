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
    } else if (err.name === 'CastError') {
        status = 400;
        code = 'INVALID_ID';
        message = 'Invalid ID format';
    } else if (err.code === 11000) {
        status = 409;
        code = 'CONFLICT';
        message = 'Resource already exists';
    } else if (err.name === 'TokenExpiredError') {
        status = 401;
        code = 'TOKEN_EXPIRED';
        message = 'Token has expired';
    } else if (err.name === 'JsonWebTokenError') {
        status = 401;
        code = 'TOKEN_INVALID';
        message = 'Invalid token';
    } else {
        console.error(err);
    }

    const body = { success: false, error: { code, message } };
    if (details) body.error.details = details;

    res.status(status).json(body);
};

module.exports = errorHandler;