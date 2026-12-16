const express = require("express");
const route = express.Router();
const { register, login, getProfile, updateProfile } = require("../controllers/authController");
const { validateNewUser } = require("../middleware/validateUsers");
const { authenticateToken } = require("../middleware/authenticateToken");
const { validateUserUpdate } = require("../middleware/validateUserUpdate");

route.post("/register", validateNewUser, register);
route.post("/login", login);
route.get("/profile", authenticateToken, getProfile);
route.put("/profile", authenticateToken, validateUserUpdate, updateProfile);

module.exports = route;

