import axios from "axios";

export const BaseURL = (
  process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, "")}/api`
    : "http://localhost:5000/api"
).replace(/\/$/, "");

const AxiosInstance = axios.create({
  baseURL: BaseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

export default AxiosInstance;
export { AxiosInstance };
