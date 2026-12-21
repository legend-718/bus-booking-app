import { useEffect, useState } from "react";
import { getStation } from "../services/stationService";
import { apiError } from "../utils/apiError";

export function useStations() {
  const [stations, setStation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await getStation();

        setStation(res.data);
      } catch (error) {
        setError(apiError(error));
      } finally {
        setLoading(false);
      }
    };
    fetchCities();
  }, []);

  return { stations, loading, error};
}

