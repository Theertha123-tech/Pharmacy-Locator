function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong';
  console.error(`[${req.method}] ${req.originalUrl} -`, err.message);
  res.status(statusCode).json({ success: false, error: message });
}
module.exports = errorHandler;