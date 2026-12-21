require("dotenv").config();
const express = require("express");
const app = express();
const helmet = require("helmet");
const cors = require("cors");
const { errorMiddleware } = require("./src/utils/errorMiddleware");

const usersRoute = require("./src/routes/usersRoute");
const citiesRoute = require("./src/routes/citiesRoute");
const stationsRoute = require("./src/routes/stationsRoute");
const busesRoute = require("./src/routes/busesRoute");
const tripsRoute = require("./src/routes/tripsRoute");
const bookingRoute = require("./src/routes/bookingRoute");
const authRoute = require("./src/routes/authRoute");

app.use(helmet());
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-type", "Authorization"],
        credentials: true,
    })
);

app.use(express.json());
app.use("/api/users", usersRoute);
app.use("/api/cities", citiesRoute);
app.use("/api/stations", stationsRoute);
app.use("/api/buses", busesRoute);
app.use("/api/trips", tripsRoute);
app.use("/api/bookings", bookingRoute);
app.use("/api/auth", authRoute);

// app.use(errorMiddleware);

const port = process.env.PORT || 5000;
app.listen(port, () => 
    console.log(`Server running on port ${port}`)
)
