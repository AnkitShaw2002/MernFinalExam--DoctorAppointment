import AxiosInstance from "@/services/axios/axios";
import type { ApiResponse } from "@/features/typescript/interface/api.interface";

export async function apiGet<T>(path: string) {
  return (await AxiosInstance.get<ApiResponse<T>>(path)).data;
}
export async function apiPost<T>(path: string, body: unknown) {
  return (await AxiosInstance.post<ApiResponse<T>>(path, body)).data;
}
export async function apiPatch<T>(path: string, body?: unknown) {
  return (await AxiosInstance.patch<ApiResponse<T>>(path, body)).data;
}
export function apiError(error: unknown) {
  if (typeof error === "object" && error && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } })
      .response;
    if (response?.data?.message) return response.data.message;
  }
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}
