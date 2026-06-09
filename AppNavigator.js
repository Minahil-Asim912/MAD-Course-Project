import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import HomeScreen from "../screens/HomeScreen";

import FemaleProductScreen from "../screens/FemaleProductScreen";
import MaleProductScreen from "../screens/MaleProductScreen";
import FragranceScreen from "../screens/FragranceScreen";
import SaleScreen from "../screens/SaleScreen";

import ProductDetailScreen from "../screens/ProductDetailScreen";

import CartScreen from "../screens/CartScreen";
import CheckoutScreen from "../screens/CheckoutScreen";

import AdminScreen from "../screens/AdminScreen";
import AddProductScreen from "../screens/AddProductScreen";
import EditProductScreen from "../screens/EditProductScreen";
import OrderScreen from "../screens/OrderScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Splash */}
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
        />

        {/* Auth */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Signup"
          component={SignupScreen}
        />

        {/* Home */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        {/* Categories */}
        <Stack.Screen
          name="Female"
          component={FemaleProductScreen}
        />

        <Stack.Screen
          name="Male"
          component={MaleProductScreen}
        />

        <Stack.Screen
          name="Fragrance"
          component={FragranceScreen}
        />

        <Stack.Screen
          name="Sale"
          component={SaleScreen}
        />

        {/* Product Detail */}
        <Stack.Screen
          name="Detail"
          component={ProductDetailScreen}
        />

        {/* Cart */}
        <Stack.Screen
          name="Cart"
          component={CartScreen}
        />

        {/* Checkout */}
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
        />

        {/* Admin */}
        <Stack.Screen
          name="Admin"
          component={AdminScreen}
        />

        {/* Add Product */}
        <Stack.Screen
          name="AddProduct"
          component={AddProductScreen}
        />

        {/* Edit Product */}
        <Stack.Screen
          name="EditProduct"
          component={EditProductScreen}
        />

        <Stack.Screen
  name="Order"
  component={OrderScreen}
  options={{ headerShown: false }}
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}