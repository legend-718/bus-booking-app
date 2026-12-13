const { db } = require("../config/helper");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const AppError = require("../utils/AppError");

const userModel = require("../models/userModel");

async function registerUser({userName, email, phoneNumber, password}) {
    // Default role
    const role = "user";
    const newUser = await userModel.createUser(
        {userName, email, phoneNumber, password, role: role}
    );
    return newUser;
}
module.exports = {
    registerUser,
}