import axios from "axios";
import { API_URL } from "@/lib/constants";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let apiKey: string | null = null;

export function setApiKey(key: string) {
  apiKey = key;
}

api.interceptors.request.use((config) => {
  if (apiKey) {
    config.headers["x-api-key"] = apiKey;
  }
  return config;
});

export default api;
