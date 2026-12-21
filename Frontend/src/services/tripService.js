import api from "./api";

// Search Trips
export const searchTrips = async (searchData) => {
    const response = await api.get("/trips", {
        params: searchData,
    })

    return response.data;
}
