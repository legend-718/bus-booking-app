const AppError = require("../utils/AppError");

function validatePagination(req, res, next) {
    const {page = "1", limit = "20"} = req.query;
    // 1.validate type
    if (typeof page !== "string" || typeof limit !== "string") {
        return next(new AppError("Invalid pagination parameters", 400));
    }
    if (!/^[1-9]\d*$/.test(page) || !/^[1-9]\d*$/.test(limit)) {
        return next(new AppError("Page and limit must be positive integers", 400));
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isSafeInteger(pageNumber) || !Number.isSafeInteger(limitNumber)) {
        return next(new AppError("Pagination value is too large", 400));
    }
    // set maximum records
    if (limitNumber > 100) {
        return next(new AppError("Maximum limit is 100", 400));
    }

    req.pagination = {  
        page: pageNumber,
        limit: limitNumber,
        offset: (pageNumber - 1) * limitNumber
    };
    next();
}
module.exports = validatePagination;