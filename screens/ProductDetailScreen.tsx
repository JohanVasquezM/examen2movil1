import React from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";
import { RouteProp, useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { productosGlobal } from "./HomeScreen";
import { StackNavigationProp } from "@react-navigation/stack";

type ProductDetailRouteProp = RouteProp<RootStackParamList, "ProductDetail">
type ProductDetailNavigationProp = StackNavigationProp<RootStackParamList, "ProductDetail">

export default function ProductDetailScreen({ route }: {route: ProductDetailRouteProp}) {
  const { product } = route.params
  const navigation = useNavigation<ProductDetailNavigationProp>()

  const eliminarProducto = () => {
    const index = productosGlobal.findIndex((p) => p.id === product.id)
    if (index !== -1) {
      productosGlobal.splice(index, 1)
    alert("Producto eliminado") 
      navigation.goBack()
    }}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.nombre}</Text>
      <Text>Precio: L. {product.precio}</Text>
      <Text>Estado: {product.estado}</Text>
      <Text>Categoría: {product.categoria}</Text>
      <Text>Descripción: {product.descripcion}</Text>
      {product.imagen && <Image source={{ uri: product.imagen }} style={styles.image} />}
      <Button title="Eliminar" color="red" onPress={eliminarProducto} />
    </View>
  )}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  image: { width: 200, height: 200, marginVertical: 15, alignSelf: "center" },
})