const tripsModel = require("../models/tripsModel");
const AppError = require("../utils/AppError");

async function getAllTrips(req, res) {
  const trips = await tripsModel.getAllTrips();
  res.status(200).json({
    success: true,
    message: "All trips get successfully.",
    total: trips.length,
    data: trips,
  });
}
async function createTrip(req, res) {
  const trip = await tripsModel.createTrip(req.body);
  res.status(201).json({
    success: true,
    message: "Trip created successfully.",
    data: trip,
  });
}
async function updateTrip(req, res) {
    const id = Number(req.params.id);
    const trip = await tripsModel.updateTrip(id, req.body);
    if (!trip) {
        throw new AppError("Trip not found", 404);
    }
    res.status(200).json({
        success: true,
        message: "Trip updated successfully",
        data: trip
    });
}
async function deleteTrip(req, res) {
    const id = Number(req.params.id);
    const deleted = await tripsModel.deleteTrip(id);
    if (!deleted) {
        throw new AppError("Trip not found", 404);
    }
    res.status(200).json({
        success: true,
        message: "Trip deleted successfully.",
        data: deleted,
    });
}
module.exports = {
  getAllTrips,
  createTrip,
  updateTrip,
  deleteTrip,
};
