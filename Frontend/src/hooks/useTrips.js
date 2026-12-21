/* import { useState } from "react";
import { apiError } from "../utils/apiError";
import { searchTrips } from "../services/tripService";

export function useTrips() {
  const [trips, setTrips] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const fetchTrips = async (searchData) => {
    try {
      setSearchLoading(true);
      setSearchError("");

      const res = await searchTrips(searchData);

      setTrips(res.data);
      setPagination(res.pagination);
      setHasSearched(true);
    } catch (error) {
      setSearchError(apiError(error));
    } finally {
      setSearchLoading(false);
    }
  };

  return {
    trips,
    pagination,
    searchLoading,
    searchError,
    hasSearched,
    fetchTrips,
  };
} */
