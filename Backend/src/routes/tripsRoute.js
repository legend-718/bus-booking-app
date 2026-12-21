const express = require("express");
const { authenticateToken } = require("../middleware/authenticateToken");
const  authorize  = require("../middleware/authorize")
const { getAllTrips, getAllTripsByAdmin, createTrip, updateTrip, deleteTrip } = require("../controllers/tripsController");
const { validateCreateTrip, validateUpdateTrips } = require("../middleware/validateTrips");
const {  validateId } = require("../middleware/validateId");
const validatePagination = require("../middleware/validatePagination");
const validateTripFilter = require("../middleware/validateTripFilters");
const route = express.Router();

route.get("/", validateTripFilter, validatePagination, getAllTrips);
route.get("/admin", authenticateToken, authorize("admin"), validateTripFilter, validatePagination, getAllTripsByAdmin);
route.post("/", validateCreateTrip, createTrip);
route.put("/:id", validateId, validateUpdateTrips, updateTrip);
route.delete("/:id", validateId, deleteTrip);

module.exports = route;

