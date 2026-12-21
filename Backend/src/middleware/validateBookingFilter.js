const AppError = require("../utils/AppError");

function validateBookingFilter(req, res, next) {
    const {status, fromDate, toDate} = req.query;
    const filters = {};
    // Validate status
    if (status !== undefined) {
        const ALLOWEDSTATUS = ["Pending", "Confirmed", "Cancelled", "Completed"];
        if (typeof status !== "string" || !ALLOWEDSTATUS.includes(status)) {
            return next(new AppError("Invalid booking status", 400));
        }
        filters.status = status;
    }
    const isValidDate = (value) => {
        if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
        }
        const parsedDate = new Date(`${value}T00:00:00Z`);
        return (
            !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value
        );
    }
    // validate fromDate
    if (fromDate !== undefined) {
        if (!isValidDate(fromDate)) {
            return next(new AppError("FromDate must use a valid YYYY-MMM-DD date", 400));
        }
        filters.fromDate = fromDate;
    }
    // validate toDate
    if (toDate !== undefined) {
        if (!isValidDate(toDate)) {
            return next(new AppError("toDate must use a valid YYYY-MM-DD date", 400));
        }
        filters.toDate = toDate;
    }
    // fromDate < toDate 
    if (filters.fromDate && filters.toDate && filters.fromDate > filters.toDate) {
        return next(new AppError("fromDate cannot be after toDate", 400));
    }

    req.bookingFilters = filters;
    next();
}
module.exports = validateBookingFilter;