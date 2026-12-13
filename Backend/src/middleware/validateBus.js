const AppError = require("../utils/AppError");

function validateNewBus(req, res, next) {
  const { busNumber, busType, totalSeats, status } = req.body;

  // validate Bus Number and Bus Type
  if (
    typeof busNumber !== "string" || !busNumber.trim() ||
    typeof busType !== "string" || !busType.trim()
  ) {
    return next(new AppError("Bus number or Bus type are required", 400));
  }
  if (busNumber.length > 50) {
    throw new AppError("Bus number cannot exceed 50 characters", 400);
  }
  if (busType.length > 50) {
    throw new AppError("Bus type cannot exceed 50 characters", 400);
  }

  // validate total seats
  if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
    return next(new AppError("Total seats must be a positive integer", 400));
  }

  // validate bus status
  const busStatus = status ?? "Active";
  if (typeof busStatus !== "string" || !["Active", "Inactive"].includes(busStatus)) {
    throw new AppError("Status must be Active or Inactive", 400);
  }

  req.body.busNumber = busNumber.trim();
  req.body.busType = busType.trim();
  req.body.status = busStatus;

  next();
}
module.exports = { validateNewBus };