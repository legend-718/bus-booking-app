import axios from "axios";

export function apiError(error) {

    if (axios.isAxiosError(error)) {
        if (error.response) {
            const status = error.response.status;

            switch (status) {
                case 401:
                    return "Please login to continue.";
                
                case 403:
                    return "You do not have permission.";
                
                case 404:
                    return "The requested resource was not found.";

                case 500:
                    return "Internal server error";

                default:
                    return "Something went wrong.";
            }
        }

        if (error.code === "ECONNABORTED") {
            return "Request timed out. Please try again.";
        }

        if (error.request) {
            return "Unable to connect to the server.";
        }
    }
  return "An unexpected error occurred.";
}
