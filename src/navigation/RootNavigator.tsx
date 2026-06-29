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
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
        <Stack.Screen name="GetApp" component={GetAppScreen} />
        <Stack.Screen name="Partner" component={PartnerScreen} />
        <Stack.Screen name="BecomePartner" component={BecomePartnerScreen} />
        <Stack.Screen name="BecomeDeliveryPartner" component={BecomeDeliveryPartnerScreen} />
        <Stack.Screen name="Delivery" component={DeliveryScreen} />
        <Stack.Screen name="Admin" component={AdminScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
