import { useState } from "react";
import { useStations } from "../../hooks/useStation";
import { searchTrips } from "../../services/tripService";
import { apiError } from "../../utils/apiError";

import CardTrips from "./CardTrips";

export default function TripSearchForm() {
  const {
    stations,
    loading: stationsLoading,
    error: stationsError,
  } = useStations();

  const loading = stationsLoading;
  const error = stationsError;

  const [departureStation, setDepartureStation] = useState("");
  const [arrivalStation, setArrivalStation] = useState("");
  const [departureDate, setDepartureDate] = useState("");

  const [validationError, setValidationError] = useState("");

  // Search Trips
  const [trips, setTrips] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  // filter
  const stationOption = stations.map((s) => (
    <option key={s.station_id} value={s.station_id}>
      {s.station_name} - {s.city_name}
    </option>
  ));

  // validate Search
  const handleSearch = async (e) => {
    e.preventDefault();
    setValidationError("");
    setSearchError("");
    setTrips([]);

    // check req fields
    if (!departureStation || !arrivalStation || !departureDate) {
      setValidationError("Please fill in all field.");
      return;
    }

    // Prevent same station
    if (departureStation === arrivalStation) {
      setValidationError("Departure and arrivall station must be different.");
      return;
    }

    // Prevent past date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(`${departureDate}T00:00:00`);

    if (selectedDate < today) {
      setValidationError("Departure date cannot be in the past.");
      return;
    }

    // Prepare search date
    const searchData = {
      departure_station_id: Number(departureStation),
      arrival_station_id: Number(arrivalStation),
      date: departureDate,
    };

    try {
      setSearchLoading(true);

      const res = await searchTrips(searchData);

      setTrips(res.data);
      console.log(res.data);
    } catch (error) {
      setSearchError(apiError(error));
    } finally {
      setSearchLoading(false);
    }
  };

  if (loading) return <p>Loading search form...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-xl">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4" >

        <div>
          <label className="block text-sm font-medium mb-2"> From </label>

          <select
            value={departureStation}
            onChange={(e) => {
              setDepartureStation(e.target.value);
              setValidationError("");
            }}
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          >
            <option value="">Select Departure</option>
            {stationOption}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">To</label>

          <select
            value={arrivalStation}
            onChange={(e) => {
              setArrivalStation(e.target.value);
              setValidationError("");
            }}
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          >
            <option value=""> Select Arrival </option>
            {stationOption}
          </select>
        </div>

        <div>
          <label htmlFor="date"
            className="block text-sm font-medium mb-2"
          > Date </label>

          <input
            type="date"
            value={departureDate}
            min={new Date().toLocaleDateString("en-CA")}
            onChange={(e) => {
              setDepartureDate(e.target.value);
              setValidationError("");
            }}
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />
        </div>

        {/* Validation Error */}
        {validationError && (
          <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-500">
            {validationError}
          </p>
        )}

        {/* Search Buutton */}
        <div className="flex items-end">
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold rounded-lg px-4 py-3 hover:bg-blue-700 transition"
          >Search Trips</button>
        </div>
      </form>

      {/* Search Results */}
      <div className="mt-6 flex flex-col max-w-4xl gap-2 m-auto">
        {searchLoading && <p>Searching trips...</p>}

        {searchError && <p className="text-red-500">{searchError}</p>}

        {!searchLoading && !searchError && trips.length === 0 && (
          <p>No trips found.</p>
        )}

        {trips.map((trip) => (
          <CardTrips key={trip.trip_id} trip={trip} />
        ))}
      </div>

    </div>
  );
}
