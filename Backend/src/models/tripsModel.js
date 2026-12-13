const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

async function getAllTrips() {
  const [rows] = await db.query(`
        SELECT 
            t.trip_id,
            t.bus_id,
            b.bus_number,
            b.bus_type,
            t.departure_station_id,
            d.station_name AS departure_station,
            t.arrival_station_id,
            a.station_name AS arrival_station,
            t.departure_time,
            t.arrival_time,
            t.price,
            t.status,
            t.created_at
        FROM trips AS t
        INNER JOIN buses AS b
            ON t.bus_id = b.bus_id
        INNER JOIN bus_stations AS d
            ON t.departure_station_id = d.station_id
        INNER JOIN bus_stations AS a
            ON t.arrival_station_id = a.station_id
        ORDER BY t.trip_id ASC
    `);
  return rows;
}
async function createTrip({
  bus_id,
  departure_station_id,
  arrival_station_id,
  departure_time,
  arrival_time,
  price,
  status,
}) {
  const [rows] = await db.execute(
    `
        INSERT INTO trips (
            bus_id,
            departure_station_id,
            arrival_station_id,
            departure_time,
            arrival_time,
            price,
            status
        ) VALUES (?, ?, ?, ?, ?, ?, ? )`,
    [
      bus_id,
      departure_station_id,
      arrival_station_id,
      departure_time,
      arrival_time,
      price,
      status,
    ],
  );
  return {
    trip_id: rows.insertId,
    bus_id,
    departure_station_id,
    arrival_station_id,
    departure_time,
    arrival_time,
    price,
    status,
  };
}
async function updateTrip(
  id,
  {
    bus_id,
    departure_station_id,
    arrival_station_id,
    departure_time,
    arrival_time,
    price,
    status,
  },
) {
  const [rows] = await db.execute(
    `UPDATE trips
        SET
            bus_id = ?,
            departure_station_id = ?,
            arrival_station_id = ?,
            departure_time = ?,
            arrival_time = ?,
            price = ?,
            status = ?
        WHERE trip_id = ?
       `,
    [
      bus_id,
      departure_station_id,
      arrival_station_id,
      departure_time,
      arrival_time,
      price,
      status,
      id,
    ],
  );
  return rows.affectedRows > 0;
}
async function deleteTrip(id) {
  try {
    const [rows] = await db.execute(`DELETE FROM trips WHERE trip_id = ?`, [
      id,
    ]);
    return rows.affectedRows > 0;
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      throw new AppError(
        "Cannot delete this trip because bookings already exist",
        409,
      );
    }
    throw error;
  }
}

module.exports = {
  getAllTrips,
  createTrip,
  updateTrip,
  deleteTrip,
};
