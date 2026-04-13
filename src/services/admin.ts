import api from "./api";

export const fetchAdminRestaurants = (params?: { approved?: string; page?: number }) =>
  api.get("/admin/restaurants", { params });

export const approveRestaurant = (id: string) =>
  api.patch(`/admin/restaurants/${id}/approve`);

export const suspendRestaurant = (id: string) =>
  api.patch(`/admin/restaurants/${id}/suspend`);

export const fetchAdminAnalytics = () => api.get("/admin/analytics");

export const fetchAdminRestaurantAnalytics = (id: string) =>
  api.get(`/admin/restaurants/${id}/analytics`);

export const fetchAdminDeliveryPartnerAnalytics = (id: string) =>
  api.get(`/admin/delivery-partners/${id}/analytics`);
