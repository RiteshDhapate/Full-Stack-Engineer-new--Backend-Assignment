const errorMiddleware = (error, req, res, next) => {
  console.error('Error:', error);

  let statusCode = 500;
  let message = 'Internal server error';

  if (error.message.includes('not found')) {
    statusCode = 404;
    message = error.message;
  } else if (error.message.includes('Invalid')) {
    statusCode = 400;
    message = error.message;
  } else if (error.message.includes('API error')) {
    statusCode = 503;
    message = 'External service unavailable';
  } else if (error.message.includes('rate limit')) {
    statusCode = 429;
    message = 'Rate limit exceeded';
  }

  res.status(statusCode).json({
    error: message,
    timestamp: new Date().toISOString(),
    path: req.path
  });
};

module.exports = errorMiddleware;