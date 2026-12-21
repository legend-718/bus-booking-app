
import { useEffect, useState } from "react";
import api from "../../services/api";

function Trips() {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchTrips() {
            try {
                const response = await api.get("/trips");

                console.log("API Response:", response.data);

                const tripData =
                    response.data.data ??
                    response.data.results ??
                    [];

                setTrips(Array.isArray(tripData) ? tripData : []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to fetch trips"
                );
            } finally {
                setLoading(false);
            }
        }
        fetchTrips();
    }, []);

    if (loading) {
        return <p className="p-8">Loading trips...</p>;
    }

    if (error) {
        return <p className="p-8 text-red-500">{error}</p>;
    }

    return (
        <div className="p-8">
            <h1 className="mb-6 text-3xl font-bold">
                Available Trips
            </h1>

            {trips.length === 0 ? (
                <p>No trips available.</p>
            ) : (
                <div className="grid gap-4">
                    {trips.map((trip) => (
                        <div
                            key={trip.trip_id}
                            className="rounded-lg border p-5 shadow-sm"
                        >
                            <h2 className="text-xl font-bold">
                                {trip.departure_station}
                                {" → "}
                                {trip.arrival_station}
                            </h2>

                            <p>Bus: {trip.bus_number}</p>
                            <p>Price: ${trip.price}</p>
                            <p>Status: {trip.status}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Trips;
