import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_BASE_URL || "https://mockmate-r9co.onrender.com";

const api = axios.create({
  baseURL,
  withCredentials: true, // if you use cookies/sessions
});

export default api;
