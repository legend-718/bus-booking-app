import { useEffect, useState } from "react";
import { getCities } from "../services/cityService";
import { apiError } from "../utils/apiError";

export function useCities() {
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const res = await getCities();

                setCities(res.data);
            } catch (error) {
                setError(apiError(error));   
            } finally {
                setLoading(false);
            }
        };
        fetchCities();
    }, []);

    return { cities, loading, error };
}