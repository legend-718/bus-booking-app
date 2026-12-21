import api from "./api";

export const getStation = async () => {
    const response = await api.get("/stations");

    return response.data;
}