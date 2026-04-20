import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { isApiSuccess } from '../models/api-response.models';
import { Producto, ProductosQuery, ProductosPaginados } from '../models/producto.models';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  constructor(private http: HttpClient) {}

  getProductos(query?: ProductosQuery): Observable<ProductosPaginados> {
    let params = new HttpParams();
    if (query?.q) params = params.set('q', query.q);
    if (query?.categoriaId != null) params = params.set('categoriaId', query.categoriaId);
    if (query?.page != null) params = params.set('page', query.page);
    if (query?.size != null) params = params.set('size', query.size);

    return this.http.get<any>('/api/productos', { params }).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        // El backend puede devolver array o paginado; normalizamos a ProductosPaginados
        const data = res.data;
        if (Array.isArray(data)) {
          return { items: data, total: data.length, page: 0, size: data.length } as ProductosPaginados;
        }
        return data as ProductosPaginados;
      }),
      catchError(err => throwError(() => err)),
    );
  }

  getProductoById(id: number): Observable<Producto> {
    return this.http.get<any>(`/api/productos/${id}`).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Producto;
      }),
      catchError(err => throwError(() => err)),
    );
  }

  getProductoBySku(sku: string): Observable<Producto> {
    return this.http.get<any>(`/api/productos/sku/${sku}`).pipe(
      map(res => {
        if (!isApiSuccess(res)) throw new Error(res.message);
        return res.data as Producto;
      }),
      catchError(err => throwError(() => err)),
    );
  }
}
