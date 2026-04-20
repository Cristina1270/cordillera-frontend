export type TicketEstado = 'ABIERTO' | 'EN_PROCESO' | 'CERRADO';

export interface Ticket {
  id: number;
  clienteId: number;
  asunto: string;
  descripcion: string;
  estado: TicketEstado;
  fechaCreacion: string;
  fechaActualizacion?: string;
}

export interface CrearTicketRequest {
  clienteId: number;
  asunto: string;
  descripcion: string;
}

export interface ActualizarTicketEstadoRequest {
  estado: TicketEstado;
}
