import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { isApiSuccess } from '../models/api-response.models';
import { Ticket, CrearTicketRequest, TicketEstado, ActualizarTicketEstadoRequest } from '../models/ticket.models';

@Injectable({ providedIn: 'root' })
export class TicketsService {
  constructor(private http: HttpClient) {}

  getTicketsByCliente(clienteId: number): Observable<Ticket[]> {
    return this.http.get<any>(`/api/clientes/${clienteId}/tickets`).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Ticket[];
      }),
      catchError(err => throwError(() => err)),
    );
  }

  crearTicket(body: CrearTicketRequest): Observable<Ticket> {
    return this.http.post<any>('/api/clientes/tickets', body).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Ticket;
      }),
      catchError(err => throwError(() => err)),
    );
  }

  actualizarEstado(id: number, estado: TicketEstado): Observable<Ticket> {
    const body: ActualizarTicketEstadoRequest = { estado };
    return this.http.put<any>(`/api/clientes/tickets/${id}/estado`, body).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Ticket;
      }),
      catchError(err => throwError(() => err)),
    );
  }
}
