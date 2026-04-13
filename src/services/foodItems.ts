import api from "./api";

export const fetchMenu = (restaurantId: string) =>
  api.get(`/food-items/restaurants/${restaurantId}/menu`);

export const addFoodItem = (data: {
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  imageUrl?: string;
}) => api.post("/food-items", data);

export const deleteFoodItem = (itemId: string) =>
  api.delete(`/food-items/${itemId}`);
