import api from "./api";

export interface DeliveryAddress {
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export const placeCodOrder = (data: {
  restaurantId: string;
  items: { itemId: string; qty: number }[];
  deliveryAddress: DeliveryAddress;
  idempotencyKey: string;
}) => api.post("/orders/checkout/cod", data);

export const createOnlineOrder = (data: {
  restaurantId: string;
  items: { itemId: string; qty: number }[];
  deliveryAddress: DeliveryAddress;
  idempotencyKey: string;
}) => api.post("/orders/checkout", data);

export const fetchOrderHistory = () => api.get("/orders/history");

export const fetchOrderById = (orderId: string) => api.get(`/orders/${orderId}`);
