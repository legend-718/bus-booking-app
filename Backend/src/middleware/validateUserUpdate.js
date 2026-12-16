const { normolizePhone } = require("../middleware/normolizePhone");
const AppError = require("../utils/AppError");
const allowedFields = ["user_name", "phone_number", "email"];

function validateUserUpdate(req, res, next) {
  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return next(new AppError("Request body must be an object", 400));
  }

  // 2.Reject fields that are not allowed
  const suppliedFields = Object.keys(body);
  const invalidFields = suppliedFields.filter(
    (field) => !allowedFields.includes(field),
  );

  if (invalidFields.length > 0) {
    return next(new AppError(`Invalid fields in request body: ${invalidFields.join(", ")}`, 400));
  }

  // 3. Require at least one field
  if (suppliedFields.length === 0) {
    return next(new AppError("Provide at least one field to update", 400));
  }

  // 4.validate name if provided
  if (body.user_name !== undefined) {
    if (typeof body.user_name !== "string" || body.user_name.trim() === "") {
      return next(new AppError("Invalid name provided", 400));
    }

    body.user_name = body.user_name.trim();
  }

  // 5.validate email format
  if (body.email !== undefined) {
    if (typeof body.email !== "string") {
      return next(new AppError("Email must be a string", 400));
    }

    const email = body.email.trim();

    if (
      typeof body.email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return next(new AppError("Invalid email format", 400));
    }
    body.email = email;
  }

  // 7. validate phoneNumber if provided (null = remove the number)
  if (body.phone_number !== undefined && body.phone_number !== null) {
    if (typeof body.phone_number !== "string") {
      return next(new AppError("Phone number must be a string", 400));
    }

    const phone = normolizePhone(body.phone_number);
    if(!phone) {
        return next(new AppError("Invalid phone number format", 400));
    }

    body.phone_number = phone;
  }

  next();
}

module.exports = {
  validateUserUpdate,
};
