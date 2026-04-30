import axios from "axios";

const api = axios.create({
  baseURL: "https://scholarisiq.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// This "Interceptor" automatically attaches your token to every request
// so you don't have to write it over and over again.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
