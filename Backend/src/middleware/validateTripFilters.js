const AppError = require("../utils/AppError");

function validateTripFilter(req, res, next) {
    const {departure_station_id, arrival_station_id, date, status} = req.query;
    const filter = {};
    // 1. validate from
    if (departure_station_id !== undefined) {
        if (typeof departure_station_id !== "string" || !Number.isSafeInteger(Number(departure_station_id))) {
            return next(new AppError("Invalid departure station ID", 400));
        }
        filter.departure_station_id = Number(departure_station_id);
    }
    // 2. validate to
    if (arrival_station_id !== undefined) {
        if (typeof arrival_station_id !== "string" || !Number.isSafeInteger(Number(arrival_station_id))) {
            return next(new AppError("Invalid arrival station ID", 400));
        }
        filter.arrival_station_id = Number(arrival_station_id);
    }
    // 3. From and To station must defferent
    if (filter.departure_station_id !== undefined && 
        filter.arrival_station_id !== undefined &&
        filter.departure_station_id === filter.arrival_station_id
    ) {
        return next(new AppError("From and To station must be different", 400));
    }
    // 4.validate From Date
    if (date !== undefined) {
        if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return next(new AppError("Date must use YYYY-MM-DD format", 400));
        }
        const parseDate = new Date(`${date}T00:00:00Z`);
        if (Number.isNaN(parseDate.getTime()) || parseDate.toISOString().slice(0, 10) !== date) {
            return next(new AppError("Invalid departure date", 400));
        }
        filter.date = date;
    }
    // 5.validate trips status
    if (status !== undefined) {
        const ALLOWEDSTATUS = ["Scheduled", "InProgress", "Completed", "Cancelled"];
        if (typeof status !==  "string" || !ALLOWEDSTATUS.includes(status)) {
            return next(new AppError("Invalid trip status", 400));
        }
        filter.status = status;
    }

    // 6. Attach validate filter
    req.tripFilters = filter;
    next();
}
module.exports = validateTripFilter;