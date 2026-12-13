const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

async function getAllBuses() {
    const [rows] = await db.query(`SELECT * FROM buses ORDER BY bus_id ASC`);
    return rows;
}
async function createBus({ busNumber, busType, totalSeats, status}) {
    try {
        const [rows] = await db.execute(`
            INSERT INTO buses (bus_number, bus_type, total_seats, status)
            VALUES (?, ?, ?, ?);
        `, [busNumber, busType, totalSeats, status]);
        return {
            bus_id: rows.insertId,
            bus_number: busNumber,
            bus_type: busType,
            total_seats: totalSeats,
            status,
        };
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            throw new AppError("Bus number already exists", 409);
        }
        throw error;
    }
}
async function updateBus(id, { busNumber, busType, totalSeats, status} ) {
    try {
        const [rows] = await db.execute(`
            UPDATE buses
            SET
                bus_number = ?,
                bus_type = ?,
                total_seats = ?,
                status = ?
            WHERE bus_id = ?;
        `, [busNumber, busType, totalSeats, status, id]);
        return rows.affectedRows > 0;
    } catch (error) {
        // Duplicate bus number
        if (error.code === "ER_DUP_ENTRY") {
            throw new AppError("Bus number already exists", 409);
        }
        throw error;
    }
}
async function deleteBus(id) {
    try {
        const [rows] = await db.execute(`DELETE FROM buses WHERE bus_id = ?`, [id]);
        return rows.affectedRows > 0;
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            throw new AppError("Cannot delete this bus because it is being used by bus trips", 409);
        }
        throw error;
    }
}
module.exports = {
    getAllBuses,
    createBus,
    updateBus,
    deleteBus,
}