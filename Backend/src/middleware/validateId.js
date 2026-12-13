const AppError = require("../utils/AppError");

function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid params id", 400);
  }
  next();
}

module.exports = { validateId };