import api from "./api";

export const requestOTP = (phone: string) =>
  api.post("/auth/request-otp", { phone });

export const verifyOTP = (phone: string, otp: string, name?: string) =>
  api.post("/auth/verify-otp", { phone, otp, name });

export const getMe = () => api.get("/auth/me");

export const logout = () => api.post("/auth/logout");

export const refreshToken = (refreshToken: string) =>
  api.post("/auth/refresh-token", { refreshToken });

export const partnerUpgrade = () => api.post("/auth/partner-upgrade");

export const deliveryPartnerUpgrade = () => api.post("/auth/delivery-partner-upgrade");

export const updateProfile = (name: string, token?: string) =>
  api.put("/auth/profile", { name }, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
