import axios from "axios";
import useUIStore from "../store/uiStore";

const api = axios.create({
  baseURL: "https://inventory-app-backend-topaz.vercel.app/api",
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || "Something went wrong";

    useUIStore.getState().showToast(message, "error");

    return Promise.reject(error);
  }
);


export default api;