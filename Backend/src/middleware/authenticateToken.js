const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

// Check Token
function authenticateToken(req, res, next) {
  try {
    // Get authorization header
    const authHeader = req.headers.authorization;

    // Check bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("Authentication required", 401));
    }
    // Extract token from header
    const token = authHeader.split(" ")[1];
    if (!token) {
      return next(new AppError("Token is missing", 401));
    }

    // Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user information to req
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(new AppError("Token has expired. Please login again.", 401));
    }
    next(error);
  }
}

module.exports = { authenticateToken };
