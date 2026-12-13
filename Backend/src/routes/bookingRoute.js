const express = require("express");
const { getAllBooking, createBooking, getMyBooking, cancelBooking, confirmBooking, getAvailableSeats } = require("../controllers/bookingController");
const { validateNewBooking, validateBookingId } = require("../middleware/validatebooking");
const route = express.Router();

route.get("/", getAllBooking);
route.post("/", validateNewBooking, createBooking);
route.get("/trips/:tripId/available-seats", getAvailableSeats);
route.patch("/:bookingId/cancel", validateBookingId, cancelBooking);
route.patch("/:bookingId/confirm", validateBookingId, confirmBooking);
route.get("/user/:userId", getMyBooking);

module.exports = route;