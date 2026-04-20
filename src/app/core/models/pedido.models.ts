export type PedidoEstado =
  | 'PENDIENTE'
  | 'CONFIRMADO'
  | 'EN_PROCESO'
  | 'ENVIADO'
  | 'ENTREGADO'
  | 'CANCELADO';

export interface PedidoItem {
  productoId: number;
  productoNombre?: string;
  cantidad: number;
  precioUnitario: number;
  subtotal?: number;
}

export interface Pedido {
  id: number;
  clienteId: number;
  items: PedidoItem[];
  total: number;
  estado: PedidoEstado;
  fechaCreacion: string;
  fechaActualizacion?: string;
}

export interface CrearPedidoRequest {
  clienteId: number;
  items: Pick<PedidoItem, 'productoId' | 'cantidad'>[];
}
