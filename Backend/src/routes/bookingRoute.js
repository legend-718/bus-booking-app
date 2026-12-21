const express = require("express");
const { getAllBooking, createBooking, getMyBooking, cancelBooking, confirmBooking, getAvailableSeats } = require("../controllers/bookingController");
const { validateNewBooking, validateBookingId } = require("../middleware/validatebooking");
const validatePagination = require("../middleware/validatePagination");
const { authenticateToken } = require("../middleware/authenticateToken");
const validateBookingFilter = require("../middleware/validateBookingFilter");
const  authorize  = require("../middleware/authorize")
const route = express.Router();

// Get all booking (admin)
route.get("/", authenticateToken, authorize("admin"), validateBookingFilter, validatePagination, getAllBooking);
// Create booking by own token
route.post("/", authenticateToken, validateNewBooking, createBooking);
// Poblic
route.get("/trips/:tripId/available-seats", getAvailableSeats);
// Cancell and Confirm booking by admin-only
route.patch("/:bookingId/cancel", authenticateToken, authorize("admin"), validateBookingId, cancelBooking);
route.patch("/:bookingId/confirm", authenticateToken, authorize("admin"), validateBookingId, confirmBooking);
// Get booking by own token
route.get("/user", authenticateToken, getMyBooking);

module.exports = route; 