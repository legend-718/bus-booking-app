const express = require("express");
const { getAllCities, getCityById, createCity, updateCity, deleteCity } = require("../controllers/citiesController");
const {  validateId } = require("../middleware/validateId");
const { validateNewCity } = require("../middleware/​validateCity");
const { authenticateToken } = require("../middleware/authenticateToken");
const  authorize  = require("../middleware/authorize")
const router = express.Router();

router.get("/", getAllCities);

// below path use by admin only
router.use(authenticateToken, authorize("admin"));

router.post("/", validateNewCity, createCity);
router.get("/:id", validateId, getCityById);
router.put("/:id", validateId, validateNewCity, updateCity);
router.delete("/:id", validateId, deleteCity);

module.exports = router;