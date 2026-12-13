const AppError = require("../utils/AppError");

function validateNewCity(req, res, next) {
  const { name } = req.body;
  if (typeof name !== "string" || !name.trim()) {
    return next(new AppError("Invalid city Name", 400));
  }
  const trimmedName = name.trim();
  if (trimmedName.length > 100) {
    return next(new AppError("City name must not exceed 100 characters", 400));
  }
  req.body.cityName = trimmedName;
  next();
}
module.exports = {
  validateNewCity
};
