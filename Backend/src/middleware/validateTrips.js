const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

// 4. Validate DateTime
const dateTimeRegex = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
const STATUSES = ["Scheduled", "InProgress", "Completed", "Cancelled"];

function isValidDateTime(value) {
  if (typeof value !== "string" || !dateTimeRegex.test(value)) {
    return false;
  }
  
  const isUtc = value.replace(" ", "T") + "Z";
  const date = new Date(isUtc);
  
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 19) !== value.replace(" ", "T")){
    return null;
  }
  
  return date;
}

// validate trips data
async function validateNewTrip(req, res, next, isUpdate) {
  const {
    bus_id,
    departure_station_id,
    arrival_station_id,
    departure_time,
    arrival_time,
    price,
    status
  } = req.body || {};

  // validate Bus and station ID
  if (
    !Number.isInteger(bus_id) ||
    bus_id <= 0 ||
    !Number.isInteger(departure_station_id) ||
    departure_station_id <= 0 ||
    !Number.isInteger(arrival_station_id) ||
    arrival_station_id <= 0
  ) {
    return next(new AppError("Invalid bus or station ID", 400));
  }
  // station must be different
  if (departure_station_id === arrival_station_id) {
    return next(
      new AppError("Departure and arrival station must be different", 400),
    );
  }

  // validate Time
  const depDate = isValidDateTime(departure_time);
  const arrDate = isValidDateTime(arrival_time);

  if (!depDate) {
    return next(new AppError("Invalid departure time. Use YYYY-MM-DD HH:mm:ss", 400));
  }

  if (!arrDate) {
    return next(new AppError("Invalid arrival time. Use YYYY-MM-DD HH:mm:ss", 400));
  }

  if (arrDate <= depDate) {
    return next(new AppError("Arrival time must be after departure time", 400));
  }

  // validate price
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return next(new AppError("Price must be a valid greater then 0", 400));
  }

  // validate status (create or update)
  const tripStatus = isUpdate ? status : (status ?? "Scheduled");
  if (!STATUSES.includes(tripStatus)) {
    return next(new AppError("Trip status must be Scheduled, InProgress, Completed or Cancelled", 400));
  }
  if (!isUpdate && tripStatus !== "Scheduled") {
    return next(new AppError("New trip must have Scheduled status", 400));
  }

  // And then validate in DB (bus and station)
  const [buses] = await db.execute(
    `SELECT bus_id, status FROM buses WHERE bus_id = ?`,
    [bus_id],
  );

  if (buses.length === 0) {
    return next(new AppError("Bus not found", 404));
  }
  if (buses[0].status !== "Active") {
    return next(new AppError("This bus is not active", 409));
  }

  const [stations] = await db.execute(
    `SELECT station_id FROM bus_stations WHERE station_id IN (?, ?)`,
    [departure_station_id, arrival_station_id]
  );
  if (stations.length !== 2) {
    return next(new AppError("One or both stations do not exist", 404));
  }

  req.body.status = tripStatus;
  next();
}

// Validate create trip
async function validateCreateTrip(req, res, next) {
    await validateNewTrip(req, res, next, false);
}

async function validateUpdateTrips(req, res, next) {
    await validateNewTrip(req, res, next, true);
}
module.exports = { 
    validateCreateTrip,
    validateUpdateTrips,
};
