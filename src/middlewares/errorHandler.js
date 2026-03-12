// Global error handler
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  // In production, we might want to hide the full error stack
  res.status(status).render('error', {
    title: 'Error',
    message,
    status,
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
};

module.exports = errorHandler;
