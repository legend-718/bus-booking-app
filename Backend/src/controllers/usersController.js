const AppError = require("../utils/AppError");
const userModel = require("../models/userModel");
const { hash } = require("bcrypt");

async function getAllUsers(req, res, next) {
    try {
        // 1.Get validated pagination value
        const {page, limit, offset} = req.pagination;
        // For search
        const { search } = req.userSearch;
        // 2.Get user from model
        const result = await userModel.getAllUser({limit, offset, search});
        // 3.find total page
        const totalPage = Math.ceil(result.total / limit);
        res.status(200).json({
            success: true,
            meta: {
                total: result.total,
                totalPage,
                currentPage: page,
                limit,
                hasNextPage: page < totalPage,
                hasPrevPage: page > 1
            },
            result: result.rows.length,
            data: result.rows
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
async function updateUserById(req, res) {
    const userId = Number(req.params.id);
    const {userName, email, phoneNumber, role} = req.body; 
    const user = await userModel.updateUserById(userId, {userName, email, phoneNumber, role});
    res.status(200).json({
        success: true,
        message: "User updated successfully.",
        data: user
    });
}
async function deleteUserById(req, res) {
    const userId = Number(req.params.id);
    // Provent admin from deleting their own account
    if (userId === req.user.userId) {
        throw new AppError("You cannot delete your own account", 403);
    }
    await userModel.deleteUserById(userId);
    res.status(200).json({
        success: true,
        message: "User delete successfully."
    });   
}
module.exports = {
    getAllUsers,
    getUsersById,
    createUser,
    updateUserById,
    deleteUserById,
};