const AppError = require('../utils/AppError');

const validate = (schema, source = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[source], {
    abortEarly: false,     // true or false: do we want ALL the errors at once?
    stripUnknown: true,   // true or false: remove fields not in the schema?
  });

  if (error) {
    const details = error.details.map((d) => ({
      field: d.path.join('.'),
      message: d.message,
    }));
    return next(new AppError(400, 'VALIDATION_ERROR', 'Invalid request', details));
    // status for "bad request" (a number), and the code string is VALIDATION_ERROR
  }

  req[source] = value; // replace with the cleaned data
  next();
};

module.exports = validate;