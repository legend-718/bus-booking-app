const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

async function gellAllStation() {
    const [rows] = await db.query(`
        SELECT b.station_id, b.station_name, b.address, b.city_id, c.city_name 
        FROM bus_stations AS b
        INNER JOIN cities AS c
            ON b.city_id = c.city_id
        ORDER BY b.station_id ASC
    `);
    return rows;
}
async function createStation({  stationName, cityId, address  }) {
    try {
        const [rows] = await db.execute(`
            INSERT INTO bus_stations (city_id, station_name, address)
            VALUES (?, ?, ?)
        `, [cityId, stationName, address ?? null]);
        return {
            station_id: rows.insertId,
            city_id: cityId,
            station_name: stationName,
            address,
        };
    } catch (error) {
        if(error.code === "ER_NO_REFERENCED_ROW_2") {
            throw new AppError("City does not exist", 404);
        }
        throw error;
    }
}
async function updateStation(id, { cityId, stationName, address }) {
    try {
        const [rows] = await db.execute(`
            UPDATE bus_stations 
            SET 
                city_id = ?,
                station_name = ?,
                address = ?
            WHERE station_id = ?;
            `, [cityId, stationName, address ?? null, id]
        );
        return rows.affectedRows > 0;
    } catch (error) {
        if(error.code === "ER_NO_REFERENCED_ROW_2") {
            throw new AppError("City does not exist", 404);
        }
        throw error;
    }
}
async function deleteStation(id) {
    try {
        const [rows] = await db.query(`DELETE FROM bus_stations WHERE station_id = ?`, [id]);
        return rows.affectedRows > 0;
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            throw new AppError("Cannot delete this station because it is being used by bus trips", 409);
        }
        throw error;
    }
}

module.exports = { 
    gellAllStation,
    createStation,
    updateStation,
    deleteStation,
}