import React from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import { productosGlobal } from "./HomeScreen";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";
import { Product } from "../types/Product";

type ProductListNavigationProp = StackNavigationProp<RootStackParamList, "ProductList">

export default function ProductListScreen() {
  const navigation = useNavigation<ProductListNavigationProp>()

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.row}>
      <Text>{item.nombre}</Text>
      <Text>L. {item.precio}</Text>
      <Button title="Ver" onPress={() => navigation.navigate("ProductDetail", {product: item })}/>
    </View>)

  return ( <FlatList
      data={productosGlobal}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>No hay productos</Text>}/>
  )}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
  }})