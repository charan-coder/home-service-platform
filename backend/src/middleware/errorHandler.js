export function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-unused-vars
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
}
