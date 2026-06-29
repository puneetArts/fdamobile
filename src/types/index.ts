export interface ApiRestaurant {
  id: string;
  name: string;
  description: string | null;
  address?: string;
  city: string;
  state?: string;
  pincode?: string;
  phone?: string | null;
  cuisines: string[];
  imageUrl: string | null;
  isVeg: boolean;
  isActive: boolean;
  openingTime: string;
  closingTime: string;
  latitude: number;
  longitude: number;
}

export interface ApiMenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  isVeg: boolean;
  imageUrl: string | null;
}

export interface ApiOrderItem {
  itemId: string;
  name: string;
  price: number;
  qty: number;
}

export interface ApiOrder {
  id: string;
  status: string;
  totalAmount: number;
  items: ApiOrderItem[];
  createdAt: string;
  restaurant: { id: string; name: string } | null;
  deliveryAddress?: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
}

export interface User {
  id: string;
  name: string | null;
  phone: string;
  roles: string[];
}

export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  code: string;
  color: string;
}
