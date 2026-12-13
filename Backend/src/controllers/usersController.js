const AppError = require("../utils/AppError");
const userModel = require("../models/userModel");

async function getAllUsers(req, res, next) {
    try {
        const result = await userModel.getAllUser();
        res.status(200).json({
            success: true,
            message: "Get user successfully.",
            data: result
        });
    } catch (error) {
       next(error)
    }
}
async function getUsersById(req, res, next) {
    try {
        const id = Number(req.params.id);
        const result = await userModel.getUsersById(id);
        res.status(200).json({
            success: true,
            message: "Get user by id successfully.",
            data: result
        });
    } catch (error) {
        next(error)
    }
}
async function createUser(req, res) {
    const {userName, email, phoneNumber, password, role} = req.body; 
    const user = await userModel.createUser({userName, email, phoneNumber, password, role});
    res.status(201).json({
        success: true,
        message: "User created successfully.",
        data: user
    });
}
module.exports = {
    getAllUsers,
    getUsersById,
    createUser,
};