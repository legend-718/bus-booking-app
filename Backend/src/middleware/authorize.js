const AppError = require("../utils/AppError");

function authorize(reqRole) {
    return (req, res, next) => {
        // 1. Check authentication
        if (!req.user) {
            return next(new AppError("Authentication required", 401));
        }

        // 2. Check user role
        if (req.user.role !== reqRole) {
            return next(new AppError("You don not have permission", 403));
        }

        next();
    };
}
module.exports = authorize;