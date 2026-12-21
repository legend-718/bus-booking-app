const tripsModel = require("../models/tripsModel");
const AppError = require("../utils/AppError");

// Get All Trip by user (Trip date > NOW)
async function getAllTrips(req, res) {
  // get validation from pagination
  const { page, limit, offset} = req.pagination;
  const filter = req.tripFilters;
  const trips = await tripsModel.getAllTrips({limit, offset, filter, isUser: true});
  const totalPage = Math.ceil(trips.total / limit);
  res.status(200).json({
    success: true,
    meta: {
      total: trips.total,
      totalPage,
      currentPage: page,
      limit,
      hasNextPage: page < totalPage,
      hasPrevPage: page > 1
    },
    result: trips.rows.length,
    data: trips.rows,
  });
}

// Get All trips by admin (All history)
async function getAllTripsByAdmin(req, res) {
  // get validation from pagination
  const { page, limit, offset} = req.pagination;
  const filter = req.tripFilters;
  const trips = await tripsModel.getAllTrips({limit, offset, filter, isUser: false});
  const totalPage = Math.ceil(trips.total / limit);
  res.status(200).json({
    success: true,
    meta: {
      total: trips.total,
      totalPage,
      currentPage: page,
      limit,
      hasNextPage: page < totalPage,
      hasPrevPage: page > 1
    },
    result: trips.rows.length,
    data: trips.rows,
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
  getAllTripsByAdmin,
  createTrip,
  updateTrip,
  deleteTrip,
};
