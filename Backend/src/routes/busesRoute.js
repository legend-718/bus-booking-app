const express = require("express");
const { getAllBuses, createBus, updateBus, deleteBus } = require("../controllers/busesController");
const {  validateId } = require("../middleware/validateId");
const { validateNewBus } = require("../middleware/validateBus");
const { authenticateToken } = require("../middleware/authenticateToken");
const  authorize  = require("../middleware/authorize")
const router = express.Router();

// below path use by admin only
router.use(authenticateToken, authorize("admin"));

router.get("/", getAllBuses);
router.post("/", validateNewBus, createBus);
router.put("/:id", validateId, validateNewBus, updateBus);
router.delete("/:id", validateId, deleteBus);

module.exports = router;