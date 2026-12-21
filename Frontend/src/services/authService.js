import api from "./api";
// For Register
export const registerUser = async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
}
// For Login
export const loginUser = async (isUser) => {
    const response = await api.post("/auth/login", isUser);
    return response.data;
}