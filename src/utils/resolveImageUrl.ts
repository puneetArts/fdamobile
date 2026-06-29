import { API_BASE_URL } from "../config";

const baseHost = API_BASE_URL.replace(/\/api\/v1$/, "");

export const resolveImageUrl = (value?: string | null) => {
  if (!value) return null;
  if (value.startsWith("http://localhost") || value.startsWith("http://127.0.0.1")) {
    return value.replace(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?/, baseHost);
  }
  if (value.startsWith("/")) return `${baseHost}${value}`;
  return value;
};
