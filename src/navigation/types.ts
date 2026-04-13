export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  RestaurantDetail: { id: string; name: string };
  Checkout: undefined;
  OrderDetail: { id: string };
  Help: undefined;
  GetApp: undefined;
  Partner: undefined;
  BecomePartner: undefined;
  BecomeDeliveryPartner: undefined;
  Delivery: undefined;
  Admin: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Offers: undefined;
  Orders: undefined;
  Cart: undefined;
  Profile: undefined;
};
