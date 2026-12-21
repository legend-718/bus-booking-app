const { normolizePhone } = require("../middleware/normolizePhone");
const AppError = require("../utils/AppError");

const ALLOWED = ["userName", "email", "phoneNumber", "role"];
const ROLE = ["user", "admin"];

function validateUserUpdate(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return next(new AppError("Request body must be an object", 400));
  }
  // 2.Reject fields that are not allowed
  const key = Object.keys(body);
  if (key.length === 0) {
    return next(new AppError("Provide at least one field to update", 400));
  }
  // 3. Catch field that not allowed
  const invalidFields = key.filter((e) => !ALLOWED.includes(e));
  if (invalidFields.length > 0) {
    return next(new AppError(`Invalid fields in request body: ${invalidFields.join(", ")}`, 400));
  }

  const { userName, email, phoneNumber, role} = body;
  // 4.validate name if provided
  if (userName !== undefined) {
    if (typeof userName !== "string" || !userName.trim() || userName.trim().length > 100) {
      return next(new AppError("Invalid name provided", 400));
    }
    body.userName = userName.trim();
  }

  // 5.validate email format
  if (email !== undefined) {
    if (typeof email !== "string") {
      return next(new AppError("Email must be a string", 400));
    }
    const emailTrim = email.trim();
    if (typeof emailTrim !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      return next(new AppError("Invalid email format", 400));
    }
    body.email = emailTrim;
  }
  // 7. validate phoneNumber if provided (null = remove the number)
  if (phoneNumber !== undefined && phoneNumber !== null) {
    if (typeof phoneNumber !== "string") {
      return next(new AppError("Phone number must be a string or null", 400));
    }
    const phone = normolizePhone(phoneNumber);
    if(!phone) {
      return next(new AppError("Invalid phone number format", 400));
    }
    body.phoneNumber = phone;
  }
  // 8. Validate role
  if (role !== undefined) {
    if (!ROLE.includes(role)) {
      return next(new AppError("Role must be either user or admin", 400));
    }
  }

  next();
}

module.exports = {
  validateUserUpdate,
};
