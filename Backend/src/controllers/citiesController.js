const citiesModel = require("../models/citiesModel");

async function getAllCities(req, res, next) {
  try {
    const result = await citiesModel.getAllCities();
    res.status(200).json({
      success: true,
      message: "Get all cities succesfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}
async function getCityById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const result = await citiesModel.getCityById(id);
    res.status(200).json({
      success: true,
      message: "Get city by id successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
}
async function createCity(req, res, next) {
    try {
        const { name } = req.body;
        const newCity = await citiesModel.createCity(name);
        res.status(201).json({
            success: true,
            message: "City created successfully.",
            data: newCity
        });
    } catch (error) {
        next(error);
    }
}
async function updateCity(req, res, next) {
    try {
        const id = Number(req.params.id);
        const { name } = req.body;
        const result = await citiesModel.updateCity(id, name);
        res.status(200).json({
            success: true,
            message: "City update successfully.",
            data: result
        });
    } catch (error) {
        next(error);
    }
}
async function deleteCity(req, res, next) {
  try {
    const id = Number(req.params.id);
    const result = await citiesModel.deleteCity(id);
    res.status(200).json({
      success: true,
      message: "City delete successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  } 
}
module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
};
