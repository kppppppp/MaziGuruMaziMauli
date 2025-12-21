import axios from "axios";

const api = axios.create({
  baseURL: "https://mgmabackend-production.up.railway.app",
  withCredentials: true,
});

export default api;
