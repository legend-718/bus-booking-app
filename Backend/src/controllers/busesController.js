const busesModel = require("../models/busesModel");

async function getAllBuses(req, res) {
    const buses = await busesModel.getAllBuses();
    res.status(200).json({
        success: true,
        total: buses.length,
        data: buses,
    });
}
async function createBus(req, res, next) {
    const { busNumber, busType, totalSeats, status } = req.body;
    const newBus = await busesModel.createBus({ busNumber, busType, totalSeats, status });
    res.status(201).json({
        success: true,
        message: "Bus created successfully",
        data: newBus,
    });
}
async function updateBus(req, res) {
    const id = Number(req.params.id);

    const { busNumber, busType, totalSeats, status } = req.body;
    const bus = await busesModel.updateBus(id, { busNumber, busType, totalSeats, status });
    res.status(200).json({
        success: true,
        message: "Bus updated successfully.",
        data: bus, 
    });
}
async function deleteBus(req, res) {
    const id = Number(req.params.id);
    const bus = await busesModel.deleteBus(id);
    res.status(200).json({
        success: true,
        message: "Bus deleted successfully.",
        data: bus
    });
}

module.exports = {
    getAllBuses,
    createBus,
    updateBus,
    deleteBus,
}