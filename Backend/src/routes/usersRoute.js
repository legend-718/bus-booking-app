const express = require("express");
const { getAllUsers, getUsersById, createUser } = require("../controllers/usersController");
const { validateNewUser } = require("../middleware/validateUsers");
const { authenticateToken } = require("../middleware/authenticateToken");
const  authorize  = require("../middleware/authorize")
const router = express.Router();

router.get("/", authenticateToken, authorize("admin"), getAllUsers);
router.post("/", validateNewUser, createUser);
router.get("/:id", getUsersById);

module.exports = router;