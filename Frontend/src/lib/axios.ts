import axios from "axios";

const baseURL = "https://mockmate-r9co.onrender.com";

const api = axios.create({
  baseURL,
  withCredentials: true, // if you use cookies/sessions
});

export default api;
