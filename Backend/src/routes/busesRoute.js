const express = require("express");
const { getAllBuses, createBus, updateBus, deleteBus } = require("../controllers/busesController");
const {  validateId } = require("../middleware/validateId");
const { validateNewBus } = require("../middleware/validateBus");
const router = express.Router();

router.get("/", getAllBuses);
router.post("/", validateNewBus, createBus);
router.put("/:id", validateId, validateNewBus, updateBus);
router.delete("/:id", validateId, deleteBus);

module.exports = router;