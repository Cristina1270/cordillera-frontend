import { Component } from '@angular/core';
import { Pedido, PedidoEstado } from '../../core/models/pedido.models';

@Component({
  selector: 'app-pedidos',
  standalone: false,
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
})
export class PedidosPage {
  loading = false;

  pedidos: Pedido[] = [
    { id: 1001, clienteId: 1, items: [], total: 219980, estado: 'ENTREGADO', fechaCreacion: '2025-04-10T10:00:00Z' },
    { id: 1002, clienteId: 1, items: [], total: 129990, estado: 'EN_PROCESO', fechaCreacion: '2025-04-15T14:30:00Z' },
    { id: 1003, clienteId: 1, items: [], total: 89990,  estado: 'PENDIENTE',  fechaCreacion: '2025-04-16T09:00:00Z' },
  ];

  estadoColor: Record<PedidoEstado, string> = {
    PENDIENTE:   'warning',
    CONFIRMADO:  'primary',
    EN_PROCESO:  'tertiary',
    ENVIADO:     'secondary',
    ENTREGADO:   'success',
    CANCELADO:   'danger',
  };

  estadoLabel: Record<PedidoEstado, string> = {
    PENDIENTE:   'Pendiente',
    CONFIRMADO:  'Confirmado',
    EN_PROCESO:  'En proceso',
    ENVIADO:     'Enviado',
    ENTREGADO:   'Entregado',
    CANCELADO:   'Cancelado',
  };
}
