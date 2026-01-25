import axios from "axios";

const BASE =
  import.meta.env.VITE_BACKEND_URL ??
  (typeof window !== "undefined"
    ? `${window.location.protocol}//${window.location.hostname}:3000`
    : "http://localhost:3000");

export const axiosInstance = axios.create({
  baseURL: BASE,
});

// helpful for debugging
console.debug("axios baseURL =", BASE);
