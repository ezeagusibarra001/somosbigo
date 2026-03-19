import axios from "axios";
import { BASE_URL } from "@/constants/Global";
import toast from "react-hot-toast";

const http = axios.create({
  baseURL: BASE_URL,
});

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_AWS_API_URL,
  withCredentials: true, // Esto es importante para trabajar con cookies
});

http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Error: ", error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (
      error.response?.status === 401 &&
      (error.response?.data?.message === "Token expired" ||
        error.response?.data?.message === "No access token found")
    ) {
      try {
        await api.get("/auth/refresh");

        // Reintentar la petición original
        return api(error.config);
      } catch (refreshError: any) {
        if (refreshError.response?.status === 401) {
          await api.delete("/auth/logout");
          window.location.href = "/auth";
        }
      }
    } else {
      toast.error(
        error.response?.data?.message || "Un error desconocido ha ocurrido"
      );
    }

    return Promise.reject(error);
  }
);

http.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (
      error.response &&
      error.response.data &&
      error.response.data.message === "Token expired"
    ) {
      console.log("El token ha expirado en http. Realiza alguna acción aquí.");
      // Aquí también puedes realizar la acción que desees en caso de expiración del token
    }
    return Promise.reject(error);
  }
);

export default http;
