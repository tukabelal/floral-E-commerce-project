import axios from "axios";
import { demoRequest } from "./demoBackend";
import { getToken } from "./token";

// The GitHub Pages demo is a static build, so it answers API calls in the browser.
export const isDemoMode = import.meta.env.VITE_DEMO === "true";

const BASE_URL = import.meta.env.VITE_API_URL || "/api";

const http = axios.create({ baseURL: BASE_URL, timeout: 10000 });

// Every call in src/api goes through here, so the API lives in one place.
export async function request(method, path, body) {
  if (isDemoMode) return demoRequest(method, path, body);

  const token = getToken();
  const { data } = await http.request({
    method,
    url: path,
    data: body,
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  return data;
}

export function errorMessage(error, fallback = "Something went wrong. Please try again.") {
  return error?.response?.data?.error || error?.message || fallback;
}
