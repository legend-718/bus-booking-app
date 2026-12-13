const AppError = require("../utils/AppError");

function validateNewStation(req, res, next) {
  const { stationName, cityId, address } = req.body;
    // validation city_id
    if (!Number.isSafeInteger(cityId) || cityId <= 0) {
        return next(new AppError("Invalid city ID", 400));
    }

    // validation station_name
    if(typeof stationName !== "string" || !stationName.trim()) {
        return next(new AppError("Invalid bus station name", 400));
    }
    if(stationName.trim().length > 150) {
        return next(
            new AppError("Station name must not exceed 150 characters", 400)
        );
    }

    // validation address (can null)
    if(address !== undefined && address !== null) {
        if(typeof address !== "string") {
            return next(new AppError("Invalid address", 400));
        }

        if(address.trim().length > 255) {
            return next(
                new AppError("Address must not exceed 255 characters", 400)
            );
        }

        req.body.address = address.trim() || null;
    }
    req.body.cityId = cityId;
    req.body.stationName = stationName.trim();

    next();
}
module.exports = {
  validateNewStation,
};