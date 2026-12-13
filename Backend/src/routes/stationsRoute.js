const express = require("express");
const { getAllStations, createStation, updateStation, deleteStation } = require("../controllers/stationController");
const {  validateId } = require("../middleware/validateId");
const { validateNewStation } = require("../middleware/validateStation");
const router = express.Router();

router.get("/", getAllStations);
router.post("/", validateNewStation, createStation);
router.put("/:id", validateId, validateNewStation, updateStation);
router.delete("/:id", validateId, deleteStation);

module.exports = router;