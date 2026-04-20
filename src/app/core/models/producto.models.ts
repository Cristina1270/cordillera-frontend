export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  descripcion: string;
  precio: number;
  precioOferta?: number;
  stock: number;
  categoriaId: number;
  categoriaNombre?: string;
  imagen?: string;
}

export interface ProductosQuery {
  q?: string;
  categoriaId?: number;
  page?: number;
  size?: number;
}

export interface ProductosPaginados {
  items: Producto[];
  total: number;
  page: number;
  size: number;
}
