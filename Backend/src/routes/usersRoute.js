const express = require("express");
const { getAllUsers, getUsersById, createUser, updateUserById, deleteUserById } = require("../controllers/usersController");
const validatePagination = require("../middleware/validatePagination");
const { validateNewUser } = require("../middleware/validateUsers");
const { authenticateToken } = require("../middleware/authenticateToken");
const  authorize  = require("../middleware/authorize");
const { validateUserUpdate } = require("../middleware/validateUserUpdate");
const {  validateId } = require("../middleware/validateId");
const validateUserFilter = require("../middleware/validateUserFilter");
const router = express.Router();
// All path use by admin only
router.use(authenticateToken, authorize("admin"));

router.get("/", validateUserFilter, validatePagination, getAllUsers);
router.post("/", validateNewUser, createUser);
router.get("/:id", validateId, getUsersById);
router.put("/:id", validateId, validateUserUpdate, updateUserById);
router.delete("/:id", validateId, deleteUserById);

module.exports = router;