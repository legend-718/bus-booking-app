const { db } = require("../config/helper");
const AppError = require("../utils/AppError");

async function getAllBooking({limit, offset, filter = {}}) {
    const condition = [];
    const params = [];

    // 2.filter by status
    if (filter.status !== undefined) {
        condition.push("bk.status = ?");
        params.push(filter.status);
    }
    // 3.filter by start date
    if (filter.fromDate !== undefined) {
        condition.push("bk.booking_date >= ?");
        params.push(`${filter.fromDate} 00:00:00`);
    }
    // 4.filter by end date
    if (filter.toDate !== undefined) {
        condition.push("bk.booking_date < DATE_ADD(?, INTERVAL 1 DAY)");
        params.push(`${filter.toDate} 00:00:00`);
    }
    const whereClause = condition.length > 0 ? `WHERE ${condition.join(" AND ")}` : "";

    const [rows] = await db.execute(
        `SELECT
            bk.booking_id,
            bk.user_id,
            u.user_name,
            bk.trip_id,
            b.bus_number,
            ds.station_name AS departure_station,
            ar.station_name AS arrival_station,
            t.departure_time,
            t.arrival_time,
            bk.booking_date,
            bk.total_amount,
            bk.status
        FROM bookings AS bk
        INNER JOIN users AS u ON bk.user_id = u.user_id
        INNER JOIN trips AS t ON bk.trip_id = t.trip_id
        INNER JOIN buses AS b ON t.bus_id = b.bus_id
        INNER JOIN bus_stations AS ds ON t.departure_station_id = ds.station_id
        INNER JOIN bus_stations AS ar ON t.arrival_station_id = ar.station_id
        ${whereClause}
        ORDER BY bk.booking_date DESC
        LIMIT ? OFFSET ?
        `, [...params, limit, offset]
    );
    // Count total booking
    const [countBooking] = await db.execute(
        `SELECT COUNT(*) AS total FROM bookings bk ${whereClause}
        `, params
    );
    const total = Number(countBooking[0].total);
    return {rows, total};
}
async function createBooking({ user_id, trip_id, seats}) {
    const connection = await db.getConnection();
    try {
        // Start
        await connection.beginTransaction();
        // 1. get trip and validate seats (A1-A.total_seats)
        const [trips] = await connection.execute(
            `SELECT 
                t.trip_id, 
                t.price, 
                t.status, 
                t.departure_time <= NOW() AS has_departed,
                b.total_seats 
            FROM trips AS t
            INNER JOIN buses AS b
                ON t.bus_id = b.bus_id
            WHERE t.trip_id = ? FOR UPDATE OF t`, [trip_id],
        );
        if (trips.length === 0) { throw new AppError("Trip not found", 404)}

        const trip = trips[0];
        // 2. check status
        if (trip.status !== "Scheduled") {
            throw new AppError("This trip is not availble for booking", 409);
        }
        // 3. check departure time
        if (Boolean(trip.has_departed)) {
            throw new AppError("This trip has already departed", 409);
        }
        // 4. validate seats number
        const totalSeats = trips[0].total_seats;
        for (const seat of seats) {
            const match = seat.match(/^A([1-9]\d*)$/);
            if (!match) {
                throw new AppError(`Invalid seats number: ${seat}`, 400);
            }
            const seatNumber = Number(match[1]);
            if (seatNumber > totalSeats) {
                throw new AppError(`Seat ${seat} does not exist on this bus`, 400);
            }
        }
        // 5. check reserved seats
        const getSeats = seats.map(() => "?").join(", ");
        const [reservedSeats] = await connection.execute(
            `SELECT seat_number 
             FROM booking_seats 
             WHERE trip_id = ? AND seat_number IN (${getSeats})
             `, [trip_id, ...seats],
        );
        // if seats reserved
        if (reservedSeats.length > 0) {
            throw new AppError(`Seate ${reservedSeats.map((e) => e.seat_number).join(", ")} is already reserved`, 409);
        }
        // 6. Calculate total amount
        const totalAmount = Number(trip.price) * seats.length;
        // 7. Create booking
        const [bookingResult] = await connection.execute(
            `INSERT INTO bookings 
             (user_id, trip_id, total_amount, status)
             VALUES (?, ?, ?, ?)`,
            [user_id, trip_id, totalAmount, "Pending"],
        );

        const bookingId = bookingResult.insertId;
        // 8. Insert booking_seats
        for (const seat of seats) {
            await connection.execute(
                `INSERT INTO booking_seats
                    (booking_id, trip_id, seat_number)
                 VALUES (?, ?, ?)`,
                [bookingId, trip_id, seat],
            );
        };
        // commit
        await connection.commit();
        return {
            booking_id: bookingId,
            user_id,
            trip_id,
            seats,
            total_amount: totalAmount,
            status: "Pending",
        };

    } catch (error) {
        await connection.rollback();
        if (error.code === "ER_DUP_ENTRY") {
            throw new AppError("One or more seats are already reserved", 409);
        }
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            throw new AppError("User not found", 404);
        }
        throw error;
    } finally {
        connection.release();
    }
}
// Get ower booking by user id
async function getMyBooking(user_id) {
    const [rows] = await db.execute(
      `SELECT
        bk.booking_id,
        bk.user_id,
        u.user_name,
        bk.trip_id,
        b.bus_number,
        b.bus_type,
        ds.station_name AS departure_station,
        ars.station_name AS arrival_station,
        t.departure_time,
        t.arrival_time,
        bk.booking_date,
        bk.total_amount,
        bk.status,
        GROUP_CONCAT(
            bs.seat_number
            ORDER BY bs.seat_number
            SEPARATOR ', '
        ) AS seats
      FROM bookings AS bk
      INNER JOIN trips AS t ON bk.trip_id = t.trip_id
      INNER JOIN buses AS b ON t.bus_id = b.bus_id
      INNER JOIN bus_stations AS ds ON t.departure_station_id = ds.station_id
      INNER JOIN bus_stations AS ars ON t.arrival_station_id = ars.station_id
      INNER JOIN users AS u ON u.user_id = bk.user_id
      LEFT JOIN booking_seats AS bs ON bk.booking_id = bs.booking_id
      WHERE bk.user_id = ?
      GROUP BY 
        bk.booking_id
      ORDER BY bk.booking_date DESC
    `, [user_id],
    );
    return rows;
}
// Cancell Booking
async function cancelBooking(bookingId) {
    const connection = await db.getConnection();
    let transactionStart = false;
    try {
        await connection.beginTransaction();
        transactionStart = true;

        const [bookings] = await connection.execute(
            `SELECT bk.booking_id, bk.status, t.departure_time
             FROM bookings AS bk
             INNER JOIN trips AS t
                ON bk.trip_id = t.trip_id
             WHERE bk.booking_id = ?
             FOR UPDATE`, [bookingId],
        );
        if (bookings.length === 0) {
            throw new AppError("Booking not found", 404);
        }
        const booking = bookings[0];
        if (!["Pending", "Confirmed"].includes(booking.status)) {
            throw new AppError("This booking cannot cancelled", 409);
        }
        
        const [departureCheck] = await connection.execute(
            `SELECT departure_time <= NOW() AS has_departed
             FROM trips
             WHERE trip_id = (
                SELECT trip_id
                FROM bookings
                WHERE booking_id = ?
             )
            `, [bookingId],
        );
        if (departureCheck[0].has_departed) {
            throw new AppError("Cannot cancel a booking after departure", 409);
        }

        // Get Reserved seats before delete
        const [seats] = await connection.execute(
            `SELECT seat_number FROM booking_seats WHERE booking_id = ?`,
            [bookingId],
        );

        // Cancel seats by booking id
        await connection.execute(
            `DELETE FROM booking_seats WHERE booking_id = ?`, [bookingId],
        );

        await connection.execute(
            `UPDATE bookings SET status = 'Cancelled' WHERE booking_id = ?`, [bookingId],
        );

        // commit
        await connection.commit();
        transactionStart = false;

        return {
            booking_id: bookingId,
            status: "Cancelled",
            released_seats: seats.map((e) => e.seat_number),
        };
    } catch (error) {
        // Rollback
        if (transactionStart) {
            await connection.rollback();
        }
        throw error;
    } finally {
        connection.release();
    }
}
async function confirmBooking(bookingId) {
    const conn = await db.getConnection()
    try {
        // Start
        await conn.beginTransaction();
        const [rows] = await conn.execute(
            `SELECT b.booking_id, b.status, t.status AS trip_status, t.departure_time > NOW() AS has_departed
             FROM bookings AS b
             INNER JOIN trips AS t
                ON b.trip_id = t.trip_id
             WHERE b.booking_id = ? FOR UPDATE
            `, [bookingId],
        );
        if (rows.length === 0) throw new AppError("Booking not found", 404);
        const booking = rows[0];

        if (booking.status !== "Pending") throw new AppError(`Booking is already ${booking.status}`, 409);
        if (booking.trip_status !== "Scheduled" || !booking.has_departed) {
            throw new AppError("This trip is not available fo confirmation", 409);
        }
        await conn.execute(`UPDATE bookings SET status = 'Confirmed' WHERE booking_id = ?`, [bookingId]);
        // commit
        await conn.commit();
        return {
            booking_id: bookingId,
            status: "Confirmed",
        };
    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
}
// Availible Seate
async function getAvailableSeats(tripId) {
    // Get trip and bus 
    const [trips] = await db.execute(
        `SELECT 
            t.trip_id, 
            t.status AS trip_status, 
            t.departure_time, 
            t.departure_time <= NOW() AS has_departed, 
            b.total_seats 
         FROM trips AS t
         JOIN buses AS b 
            ON b.bus_id = t.bus_id
         WHERE t.trip_id = ?
        `, [tripId],
    );
    if (trips.length === 0) throw new AppError("Trip not found", 404);

    const trip = trips[0];

    if (trip.trip_status !== "Scheduled" || trip.has_departed) {
        throw new AppError("This trip is not available for seat booking", 409);
    }

    const [seats] = await db.execute(
        `SELECT seat_number FROM booking_seats WHERE trip_id = ?`, [tripId]
    );
    // format seats A1, A3
    const allSeats = Array.from(
        {length: trip.total_seats},
        (_, index) => `A${index + 1}`
    );
    // find available seats
    const reservedSeatsNumber = new Set(
        seats.map((e) => e.seat_number)
    );
    const availableSeats = allSeats.filter(
        (e) => !reservedSeatsNumber.has(e)
    );
    return {
        trip_id: trip.trip_id,
        total_seats: trip.total_seats,
        reserved_count: reservedSeatsNumber.size,
        available_count: availableSeats.length,
        available_seats: availableSeats
    };
}
module.exports = {
    getAllBooking,
    createBooking,
    getMyBooking,
    cancelBooking,
    confirmBooking,
    getAvailableSeats,
}