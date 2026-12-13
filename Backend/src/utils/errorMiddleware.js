function errorMiddleware(err, req, res, next) {
  const statusCode = err.status || err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: 
        statusCode === 500 
          ? "Internal Server Error" 
          : err.message,
  });
}
module.exports = { errorMiddleware };
