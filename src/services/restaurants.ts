import api from "./api";

export const fetchRestaurants = (params?: { city?: string; cuisine?: string; search?: string }) =>
  api.get("/restaurants", { params });

export const fetchRestaurantById = (restaurantId: string) =>
  api.get(`/restaurants/${restaurantId}`);

export const fetchMyRestaurant = () => api.get("/restaurants/my");

export const createRestaurant = (data: {
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  latitude: number;
  longitude: number;
  cuisines: string[];
  openingTime: string;
  closingTime: string;
  imageUrl?: string;
}) => api.post("/restaurants", data);

export const updateRestaurant = (restaurantId: string, data: { imageUrl?: string; isVeg?: boolean }) =>
  api.put(`/restaurants/${restaurantId}`, data);
