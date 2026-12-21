const AppError = require("../utils/AppError");

function validateUserFilter(req, res, next) {
    const {search} = req.query;
    // No search parameter: return all users
    if (search === undefined) {
        req.userSearch = {};
        return next();
    }
    // Search must be a string
    if (typeof search !== "string") {
        return next(new AppError("Search must be string", 400));
    }
    const key = search.trim();
    // Prevent empty search
    if (!key) {
        return next(new AppError("Seatrch keyword cannot be empty", 400));
    }
    // Limit search
    if (key.length > 100) {
        return next(new AppError("Search keyword cannot exceed 100 characters", 400));
    }

    req.userSearch = { search: key }
    next();
}
module.exports = validateUserFilter;