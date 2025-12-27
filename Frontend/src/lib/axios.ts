import axios from "axios";

// const baseURL = "https://mockmate-r9co.onrender.com";
// const baseURL = "http://localhost:5000";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
