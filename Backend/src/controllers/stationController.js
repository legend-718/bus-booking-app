const stationsModels = require("../models/stationsModels");

async function getAllStations(req, res, next) {
    try {
        const stations = await stationsModels.gellAllStation();
        res.status(200).json({
            success: true,
            message: "Get all stations successfully.",
            total: stations.length,
            data: stations,
        });
    } catch (error) {
        next(error);
    }
}
async function createStation(req, res, next) {
    try {
        const { stationName, cityId, address  } = req.body;
        const newStation = await stationsModels.createStation({cityId, stationName, address});
        res.status(200).json({
            success: true,
            message: "Station created successfully.",
            data: newStation,
        });
    } catch (error) {
        next(error);
    }
}
async function updateStation(req, res, next) {
    const id = Number(req.params.id);
    const {cityId, stationName, address } = req.body;
    const result = await stationsModels.updateStation( id, {cityId, stationName, address});
    res.status(200).json({
        success: true,
        message: "Bus station updated successfully.",
        data: result,
    });
}
async function deleteStation(req, res, next) {
    const id = Number(req.params.id);
    const result = await stationsModels.deleteStation(id);
    res.status(200).json({
      success: true,
      message: "Station deleted successfully.",
      data: result,
    });
}
module.exports = {
    getAllStations,
    createStation,
    updateStation,
    deleteStation,
}