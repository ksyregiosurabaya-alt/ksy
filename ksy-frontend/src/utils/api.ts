import axios from "axios";

const { VITE_API_URL } = import.meta.env;
const api = axios.create({
  baseURL: `${VITE_API_URL}/api`,
});

let interceptorsAttached: boolean;
export const setupAxiosInterceptors = (
  start: () => void,
  stop: () => void
): void => {
  if (interceptorsAttached) return;

  interceptorsAttached = true;

  api.interceptors.request.use(
    (config) => {
      start();

      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      stop();
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => {
      stop();
      return response;
    },
    (error) => {
      stop();

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }

      return Promise.reject(error);
    }
  );
};

export default api;
