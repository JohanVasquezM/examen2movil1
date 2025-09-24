import React, { useState } from "react";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import { Product } from "../types/Product";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";

export type RootStackParamList={
  Home: undefined
  ProductList: undefined
  ProductDetail: { product: Product }
}

const Stack = createStackNavigator<RootStackParamList>()

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Nuevo Producto" }}/>
        <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: "Lista de Productos" }}/>
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: "Detalle" }}/>
      </Stack.Navigator>
    </NavigationContainer>
  )}