const express = require("express");
const { getAllUsers, getUsersById, createUser } = require("../controllers/usersController");
const { validateNewUser } = require("../middleware/validateUsers");
const router = express.Router();

router.get("/", getAllUsers);
router.get("/:id", getUsersById);
router.post("/", validateNewUser, createUser);



module.exports = router;