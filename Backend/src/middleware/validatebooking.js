const AppError = require("../utils/AppError");

function validateBookingId(req, res, next) {
    const bookingId = Number(req.params.bookingId);
    if(!Number.isInteger(bookingId) || bookingId <= 0) {
        return next(new AppError("Invalid booking ID", 400));
    }
    next();
}
function validateNewBooking(req, res, next) {
    const user_id = req.user.userId;
    const { trip_id, seats } = req.body;

    // validate user id
    if (!Number.isInteger(user_id) || user_id <= 0) {
        return next(new AppError("Invalid user ID", 400));
    }
    // Check trip_id 
    if(!Number.isInteger(trip_id) || trip_id <= 0) {
        return next(new AppError("Invalid trip ID", 400));
    }

    // Check seat_numbers 
    if(!Array.isArray(seats) || seats.length === 0) {
        return next(new AppError("Please select at least one seat", 400));
    }

    // Check if all seat numbers are strings and match the expected format (e.g., "1", "2", "3", etc.)
    if(seats.some(
        (seat) => 
            typeof seat !== "string" || 
            seat.trim().length === 0 ||
            seat.trim().length > 4
    )) {
        return next(new AppError("Invalid seat number", 400));
    }

    // Trim whitespace from seat numbers and store them in req.body
    const seatsNumber = seats.map((seat) => seat.trim().toUpperCase());

    // Check for duplicate seat numbers
    if(new Set(seatsNumber).size !== seatsNumber.length) {
        return next(new AppError("Duplicate seat numbers are not allowed", 400));
    }

    req.body.seats = seatsNumber;

    next();
}

module.exports = {
    validateNewBooking,
    validateBookingId,
};