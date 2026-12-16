const authModel = require("../models/authModel");
const AppError = require("../utils/AppError");

async function register(req, res) {
    const {userName, email, phoneNumber, password} = req.body;
    const newUser = await authModel.registerUser({
        userName,
        email,
        phoneNumber,
        password
    })
    res.status(201).json({
        success: true,
        message: "Registeration successfully.",
        data: newUser
    });
}
async function login(req, res) {
    const {email, password} = req.body;
    
    // validate required
    if (!email || !password) throw new AppError("Email and password are required", 400);
    if (typeof email !== "string" || typeof password !== "string") {
        throw new AppError("Invalid input data", 400);
    }

    const result = await authModel.login({email, password});
    res.status(200).json({
        success: true,
        message: "Login successfully.",
        data: result
    });
}
async function getProfile(req, res, next) {
    try {
        const userId = req.user.userId;
        const user = await authModel.getProfile(userId);
        res.status(200).json({
            success: true,
            message: "User Profile",
            data: user
        });
    } catch (error) {
        next(error);
    }
}
async function updateProfile(req, res, next) {
    const userId = req.user.userId;
    const {user_name, phone_number, email} = req.body;
    const user = await authModel.updateProfile(userId, {user_name, phone_number, email});
    res.status(200).json({
        success: true,
        message: "Profile update successfully",
        data: user
    });
}
module.exports = {
    register,
    login,
    getProfile,
    updateProfile,
}