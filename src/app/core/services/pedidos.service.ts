import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { isApiSuccess } from '../models/api-response.models';
import { Pedido, CrearPedidoRequest } from '../models/pedido.models';

@Injectable({ providedIn: 'root' })
export class PedidosService {
  constructor(private http: HttpClient) {}

  crearPedido(body: CrearPedidoRequest): Observable<Pedido> {
    return this.http.post<any>('/api/ventas', body).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Pedido;
      }),
      catchError(err => throwError(() => err)),
    );
  }

  getPedidoById(id: number): Observable<Pedido> {
    return this.http.get<any>(`/api/ventas/${id}`).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Pedido;
      }),
      catchError(err => throwError(() => err)),
    );
  }

  getPedidosByCliente(clienteId: number): Observable<Pedido[]> {
    return this.http.get<any>(`/api/ventas/cliente/${clienteId}`).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Pedido[];
      }),
      catchError(err => throwError(() => err)),
    );
  }
}
