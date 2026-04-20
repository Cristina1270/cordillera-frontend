import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Ticket, TicketEstado } from '../../core/models/ticket.models';

@Component({
  selector: 'app-tickets',
  standalone: false,
  templateUrl: './tickets.page.html',
  styleUrls: ['./tickets.page.scss'],
})
export class TicketsPage {
  loading = false;

  tickets: Ticket[] = [
    { id: 201, clienteId: 1, asunto: 'Producto llegó dañado',   descripcion: '', estado: 'EN_PROCESO', fechaCreacion: '2025-04-12T11:00:00Z' },
    { id: 202, clienteId: 1, asunto: 'Solicitud de devolución', descripcion: '', estado: 'ABIERTO',     fechaCreacion: '2025-04-16T08:30:00Z' },
    { id: 203, clienteId: 1, asunto: 'Consulta sobre garantía', descripcion: '', estado: 'CERRADO',     fechaCreacion: '2025-03-28T15:00:00Z' },
  ];

  estadoColor: Record<TicketEstado, string> = {
    ABIERTO:    'warning',
    EN_PROCESO: 'primary',
    CERRADO:    'medium',
  };

  estadoLabel: Record<TicketEstado, string> = {
    ABIERTO:    'Abierto',
    EN_PROCESO: 'En proceso',
    CERRADO:    'Cerrado',
  };

  constructor(private router: Router) {}

  nuevoTicket(): void {
    this.router.navigate(['/client/tickets/nuevo']);
  }
}
