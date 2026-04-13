import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";
import RestaurantDetailScreen from "../screens/RestaurantDetailScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import OrderDetailScreen from "../screens/OrderDetailScreen";
import HelpScreen from "../screens/HelpScreen";
import GetAppScreen from "../screens/GetAppScreen";
import PartnerScreen from "../screens/PartnerScreen";
import BecomePartnerScreen from "../screens/BecomePartnerScreen";
import BecomeDeliveryPartnerScreen from "../screens/BecomeDeliveryPartnerScreen";
import DeliveryScreen from "../screens/DeliveryScreen";
import AdminScreen from "../screens/AdminScreen";
import { useAuthStore } from "../store/authStore";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated());
  const isHydrating = useAuthStore((s) => s.isHydrating);

  if (isHydrating) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} options={{ headerShown: false }} />
        )}
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} options={{ title: "Restaurant" }} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: "Checkout" }} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: "Order" }} />
        <Stack.Screen name="Help" component={HelpScreen} options={{ title: "Help" }} />
        <Stack.Screen name="GetApp" component={GetAppScreen} options={{ title: "Get App" }} />
        <Stack.Screen name="Partner" component={PartnerScreen} options={{ title: "Partner" }} />
        <Stack.Screen name="BecomePartner" component={BecomePartnerScreen} options={{ title: "Become Partner" }} />
        <Stack.Screen name="BecomeDeliveryPartner" component={BecomeDeliveryPartnerScreen} options={{ title: "Become Delivery Partner" }} />
        <Stack.Screen name="Delivery" component={DeliveryScreen} options={{ title: "Delivery" }} />
        <Stack.Screen name="Admin" component={AdminScreen} options={{ title: "Admin" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
