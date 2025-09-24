export interface Product {
  id: string
  nombre: string
  descripcion: string
  precio: number
  estado: "Disponible" | "No disponible"
  categoria: string
  imagen: string | null
}