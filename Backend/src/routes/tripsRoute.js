const express = require("express");
const { getAllTrips, createTrip, updateTrip, deleteTrip } = require("../controllers/tripsController");
const { validateCreateTrip, validateUpdateTrips } = require("../middleware/validateTrips");
const {  validateId } = require("../middleware/validateId");
const route = express.Router();

route.get("/", getAllTrips);
route.post("/", validateCreateTrip, createTrip);
route.put("/:id", validateId, validateUpdateTrips, updateTrip);
route.delete("/:id", validateId, deleteTrip);

module.exports = route;

