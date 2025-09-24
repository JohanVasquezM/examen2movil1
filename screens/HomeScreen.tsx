import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Image, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";
import { Product } from "../types/Product";
import { Picker } from "@react-native-picker/picker";
import uuid from "react-native-uuid";

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, "Home">

let productosGlobal: Product[] = []

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>()
  const [nombre, setNombre] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [precio, setPrecio] = useState("")
  const [estado, setEstado] = useState<"Disponible" | "No disponible">("Disponible")
  const [categoria, setCategoria] = useState("General")
  const [imagen, setImagen] = useState<string | null>(null)

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1})

    if (!result.canceled) {
      setImagen(result.assets[0].uri)
    }}

  const guardarProducto = () => {
    if (!nombre || !precio) {
      alert("Por favor complete los campos obligatorios")
      return
    }

    const nuevo: Product = {
      id: uuid.v4().toString(),
      nombre,
      descripcion,
      precio: parseFloat(precio),
      estado,
      categoria,
      imagen }

    productosGlobal.push(nuevo)
    alert("Producto guardado!")
    limpiarCampos()
  }

  const limpiarCampos = () => {
    setNombre("")
    setDescripcion("")
    setPrecio("")
    setEstado("Disponible")
    setCategoria("General")
    setImagen(null)}

  return (
    <ScrollView style={styles.container}>
      <TextInput placeholder="Nombre" style={styles.input} value={nombre} onChangeText={setNombre}/>
      <TextInput placeholder="Descripción" style={styles.input} value={descripcion} onChangeText={setDescripcion}/>
      <Picker selectedValue={estado} onValueChange={(item) => setEstado(item)} style={styles.input}>
        <Picker.Item label="Disponible" value="Disponible" />
        <Picker.Item label="No disponible" value="No disponible"/>
      </Picker>
      <Picker selectedValue={categoria} onValueChange={(item) => setCategoria(item)} style={styles.input}>
        <Picker.Item label="General" value="General"/>
        <Picker.Item label="Electrónica" value="Electrónica"/>
        <Picker.Item label="Ropa" value="Ropa"/>
      </Picker>
      <TextInput placeholder="Precio" keyboardType="numeric" style={styles.input} value={precio} onChangeText={setPrecio}/>

      <Button title="Seleccionar Imagen" onPress={pickImage}/>
      {imagen && <Image source={{ uri: imagen }} style={styles.image}/>}

      <Button title="Guardar" onPress={guardarProducto} color="blue" />
      <Button title="Detalle Items" onPress={() => navigation.navigate("ProductList")} color="green"/>
    </ScrollView>
  )}

export { productosGlobal };

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, marginVertical: 8, padding: 8, borderRadius: 5 },
  image: { width: 100, height: 100, marginVertical: 10, alignSelf: "center" }
})