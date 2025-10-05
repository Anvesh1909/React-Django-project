import axios from "axios";
import { jwtDecode } from "jwt-decode";

// Base backend API URL
export const BASE_URL = "http://127.0.0.1:8000";

// Create axios instance for making requests
const api = axios.create({
  baseURL: BASE_URL
});

// Add an interceptor to attach JWT token automatically to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      // Decode token to check expiry
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      const expiry_date = decoded.exp;

      // If token not expired, attach to request header
      if (expiry_date > currentTime) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    // If request setup fails
    return Promise.reject(error);
  }
);

export default api;
