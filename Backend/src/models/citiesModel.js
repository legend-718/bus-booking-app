const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

async function getAllCities() {
    const [rows] = await db.query("SELECT * FROM cities");
    return rows;
}
async function getCityById(id) {
    const [rows] = await db.query(`SELECT * FROM cities WHERE city_id = ?`, [id]);
    return rows[0] || null;
}
async function createCity(name) {
    try {
    const [rows] = await db.query(`INSERT INTO cities (city_name) VALUES (?)`, [name])
    return {city_id: rows.insertId, city_name: name};
    } catch (error) {
        if(error.code === "ER_DUP_ENTRY") {
            throw new AppError("City name already exists", 409);
        }
        throw error;
    }
}
async function updateCity(id, name) {
    try {
    const [rows] = await db.query(`UPDATE cities SET city_name = ? WHERE city_id = ?`, [name, id]);
    return rows.affectedRows > 0;
    } catch(error) {
        if(error.code === "ER_DUP_ENTRY") {
            throw new AppError("City name already exists", 409);
        }
        throw error;
    }
}
async function deleteCity(id) {
    try {
        const [rows] = await db.query(`DELETE FROM cities WHERE city_id = ?`, [id]);
        return rows.affectedRows > 0;
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            throw new AppError("Cannot delete this city because it is being used by bus stations", 409);
        }
        throw error;
    }
}
module.exports = {
    getAllCities,
    getCityById,
    createCity,
    updateCity,
    deleteCity,
}