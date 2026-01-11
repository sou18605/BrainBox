import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

export const generatePPT = (data) =>
  API.post("/api/ppt/generate", data, {
    responseType: "blob",
  });
