import axios from "axios";

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error))
    return error.response?.data?.message || error.message || "Request failed.";
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}
