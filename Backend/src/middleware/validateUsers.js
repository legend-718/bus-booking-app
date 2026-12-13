const AppError = require("../utils/AppError");
const { normolizePhone } = require("../middleware/normolizePhone");

function validateNewUser(req, res, next) {
    const body = req.body;

    if(!body || typeof body !== "object" || Array.isArray(body)) {
        return next(new AppError("Request body must be an object", 400));
    }

    const {userName, email, phoneNumber, password} = body;

    //name (required)
    if(typeof userName !== "string" || userName.trim() === "") {
        return next(new AppError("Invalid or missing name", 400));
    }
    if(userName.trim().length > 100) {
        return next(new AppError("Name must not exceed 100 character", 400));
    }

    // email (req)
    if(typeof email !== "string") {
        return next(new AppError("Invalid or missing email", 400));
    }
    const trimEmail = email.trim();
    if(trimEmail.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)){
        return next(new AppError("Invalid email format", 400));
    }

    //password (req)
    if(typeof password !== "string" || password.length < 8) {
        return next(new AppError("password must be at least 8 character long", 400));
    }

    // phone number (req)
    if(phoneNumber !== undefined && password !== null) {
        const phone = normolizePhone(phoneNumber);
        if(!phone) {
            return next(new AppError("Invalid phone number format", 400));
        }
        body.phoneNumber = phone;
    }

    body.userName = userName.trim();
    body.email = trimEmail;

    next();
}

module.exports = { validateNewUser };