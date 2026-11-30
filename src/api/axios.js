import axios from "axios";
export const serverUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API = axios.create({
  baseURL: `${serverUrl}/api`,
  withCredentials: true,
  timeout: 15000
});
API.interceptors.response.use(response => response, error => {
  return Promise.reject(error);
});
export default API;
