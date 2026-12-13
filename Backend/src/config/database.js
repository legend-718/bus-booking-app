module.exports = {
  config: {
    app_name: "Bus Booking",
    app_version: "1.0",
    db: {
      HOST: process.env.DB_HOST || "localhost",
      USER: process.env.DB_USER || "root",
      PASSWORD: process.env.DB_PASSWORD || "root",
      DATABASE: process.env.DB_DATABASE || "bus_booking_db",
      PORT: process.env.DB_PORT || 3306,
    },
  },
};
