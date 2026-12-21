const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

async function getAllTrips({limit, offset, filter = {}, isUser = false}) {
  // 1. create dynamic WHERE condition
  const condition = [];
  const params = [];

  // 2. condition for users
  if (isUser) {
    condition.push("t.status = 'Scheduled'");
    condition.push("t.departure_time > NOW()");
  }
  if (filter.departure_station_id !== undefined) {
    condition.push("t.departure_station_id = ?");
    params.push(filter.departure_station_id);
  }
  if (filter.arrival_station_id !== undefined) {
    condition.push("t.arrival_station_id = ?");
    params.push(filter.arrival_station_id);
  }
  if (filter.date !== undefined) {
    condition.push("t.departure_time >= ? AND t.departure_time < DATE_ADD(?, INTERVAL 1 DAY)");
    params.push(filter.date, filter.date);
  }
  if (filter.status !== undefined) {
    condition.push("t.status = ?");
    params.push(filter.status);
  }
  // 3. WHERE clause
  const whereClause = condition.length > 0 ? `WHERE ${condition.join(" AND ")}` : "";
  //
  const [rows] = await db.query(
    `SELECT 
        t.*,
        b.bus_number,
        b.bus_type,
        d.station_name AS departure_station,
        a.station_name AS arrival_station
      FROM trips AS t
      INNER JOIN buses AS b ON t.bus_id = b.bus_id
      INNER JOIN bus_stations AS d ON t.departure_station_id = d.station_id
      INNER JOIN bus_stations AS a ON t.arrival_station_id = a.station_id
      ${whereClause}
      ORDER BY t.trip_id DESC
      LIMIT ? OFFSET ?
    `, [...params, limit, offset]
  );
  // 2. Count total trips
  const [countTrips] = await db.execute(
    `SELECT COUNT(*) AS total FROM trips t
     ${whereClause}
    `, params
  );
  const total = Number(countTrips[0].total);
  return {rows, total};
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
