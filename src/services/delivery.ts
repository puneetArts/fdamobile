import api from "./api";

export const deliveryPartnerUpgrade = () => api.post("/auth/delivery-partner-upgrade");

export const fetchDeliveryProfile = () => api.get("/delivery/profile");
export const updateDeliveryProfile = (data: { vehicleType: string; vehicleNumber: string }) =>
  api.patch("/delivery/profile", data);
export const toggleOnlineStatus = () => api.patch("/delivery/toggle-online");

export const fetchAvailableOrders = () => api.get("/delivery/orders/available");
export const fetchActiveDelivery = () => api.get("/delivery/orders/active");
export const acceptDeliveryOrder = (orderId: string) => api.post(`/delivery/orders/${orderId}/accept`);
export const rejectDeliveryOrder = (orderId: string) => api.post(`/delivery/orders/${orderId}/reject`);
export const markOrderDelivered = (orderId: string) => api.patch(`/delivery/orders/${orderId}/delivered`);

export const fetchDeliveryEarnings = () => api.get("/delivery/earnings");
