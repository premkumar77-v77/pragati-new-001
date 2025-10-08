const { ZodError } = require('zod');

// Validation error handler
const handleValidationErrors = (err, req, res, next) => {
  if (err instanceof ZodError) {
    const errors = err.errors.map(error => ({
      path: error.path.join('.'),
      message: error.message
    }));
    
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }
  
  next(err);
};

// Async error wrapper
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  handleValidationErrors,
  asyncHandler
};