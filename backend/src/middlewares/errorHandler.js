export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).json({
    message: process.env.NODE_ENV === "production" ? "Something went wrong" : err.message,
  });
};