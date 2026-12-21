const express = require("express");
const { getAllBooking, createBooking, getMyBooking, cancelBooking, confirmBooking, getAvailableSeats } = require("../controllers/bookingController");
const { validateNewBooking, validateBookingId } = require("../middleware/validatebooking");
const validatePagination = require("../middleware/validatePagination");
const { authenticateToken } = require("../middleware/authenticateToken");
const validateBookingFilter = require("../middleware/validateBookingFilter");
const route = express.Router();

// Get all booking
route.get("/", validateBookingFilter, validatePagination, getAllBooking);
route.post("/", validateNewBooking, createBooking);
route.get("/trips/:tripId/available-seats", getAvailableSeats);
route.patch("/:bookingId/cancel", validateBookingId, cancelBooking);
route.patch("/:bookingId/confirm", validateBookingId, confirmBooking);
// Get booking by own token
route.get("/user", authenticateToken, getMyBooking);

module.exports = route; 