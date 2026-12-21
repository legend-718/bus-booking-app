const bookingModel = require("../models/bookingModel");
const AppError = require("../utils/AppError");

async function getAllBooking(req, res) {
    // Catch req query from validation
    const {page, limit, offset} = req.pagination;
    const filter = req.bookingFilters;

    const bookings = await bookingModel.getAllBooking({limit, offset, filter});
    const totalPage = Math.ceil(bookings.total / limit);
    res.status(200).json({
        success: true,
        meta: {
            total: bookings.total,
            totalPage,
            currentPage: page,
            limit,
            hasNextPage: page < totalPage,
            hasPrevPage: page > 1
        },
        result: bookings.rows.length,
        data: bookings.rows
    });
}
async function createBooking(req, res) {
    const user_id = req.user.userId;
    const { trip_id, seats } = req.body || {};
    const booking = await bookingModel.createBooking(user_id, {trip_id, seats });
    res.status(201).json({
        success: true,
        message: "Booking created successfully.",
        data: booking,
    });
}
async function getMyBooking(req, res) {
    const user_id = req.user.userId;
    const myBooking = await bookingModel.getMyBooking(user_id);
    res.status(200).json({
        success: true,
        total: myBooking.length,
        data: myBooking,
    });
}
async function cancelBooking(req, res) {
    const bookingId = Number(req.params.bookingId);
    const booking = await bookingModel.cancelBooking(bookingId);
    res.status(200).json({
        success: true,
        message: "Booking cancelled successfully.",
        data: booking,
    });
}
async function confirmBooking(req, res) {
    const bookingId = Number(req.params.bookingId);
    const confirm = await bookingModel.confirmBooking(bookingId);
    res.status(200).json({
        success: true,
        message: "Booking confirmed successfully.",
        data: confirm,
    });
}
async function getAvailableSeats(req, res) {
    const tripId = Number(req.params.tripId);
    if (!Number.isInteger(tripId) || tripId <= 0) {
        throw new AppError("Invalid trip Id", 400);
    }
    const seats = await bookingModel.getAvailableSeats(tripId);
    res.status(200).json({
        success: true,
        data: seats
    });
}
module.exports = {
    getAllBooking,
    createBooking,
    getMyBooking,
    cancelBooking,
    confirmBooking,
    getAvailableSeats,
}