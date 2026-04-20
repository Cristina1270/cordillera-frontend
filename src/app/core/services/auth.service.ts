import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, finalize, map, switchMap } from 'rxjs/operators';

import { isApiSuccess, ApiResponse } from '../models/api-response.models';
import { LoginRequest, LoginResponse } from '../models/auth.models';
import { User } from '../models/user.models';
import { ALLOWED_ROLE } from '../models/role.models';
import { SessionService } from './session.service';
import { UserService } from './user.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private http: HttpClient,
    private session: SessionService,
    private userService: UserService,
  ) {}

  /**
   * Flujo completo: POST /login → guarda token → GET /me → valida rol CLIENTE → guarda usuario.
   * Emite el User si todo va bien.
   * Lanza error con name='WRONG_ROLE' si el rol no es CLIENTE.
   */
  login(body: LoginRequest): Observable<User> {
    return this.http.post<ApiResponse<LoginResponse>>('/api/auth/login', body).pipe(
      switchMap(res => {
        if (!isApiSuccess(res)) {
          return throwError(() => new Error(res.message));
        }
        this.session.setToken(res.data.token);
        return this.http.get<ApiResponse<User>>('/api/auth/me');
      }),
      map(res => {
        if (!isApiSuccess(res)) {
          throw new Error(res.message);
        }
        const user = res.data;
        if (user.rol !== ALLOWED_ROLE) {
          this.session.clearToken();
          const err = new Error('Este perfil corresponde a otra aplicación. Usa la app móvil.');
          err.name = 'WRONG_ROLE';
          throw err;
        }
        this.userService.setUser(user);
        return user;
      }),
      catchError(err => {
        if (err.name !== 'WRONG_ROLE') {
          this.session.clearToken();
        }
        return throwError(() => err);
      }),
    );
  }

  /**
   * Cierra sesión en el backend y limpia token + usuario local.
   * Si el backend falla, limpia igual (seguro para el cliente).
   */
  logout(): Observable<void> {
    return this.http.post<ApiResponse<void>>('/api/auth/logout', {}).pipe(
      finalize(() => {
        this.session.clearToken();
        this.userService.clearUser();
      }),
      map(() => void 0),
      catchError(() => of(void 0)),
    );
  }

  /**
   * Restaura la sesión tras recarga de página si hay token almacenado.
   * Emite el User si el token sigue válido y el rol es CLIENTE, null en caso contrario.
   */
  restoreSession(): Observable<User | null> {
    if (!this.session.hasToken()) {
      return of(null);
    }
    return this.http.get<ApiResponse<User>>('/api/auth/me').pipe(
      map(res => {
        if (!isApiSuccess(res)) {
          this.session.clearToken();
          return null;
        }
        const user = res.data;
        if (user.rol !== ALLOWED_ROLE) {
          this.session.clearToken();
          return null;
        }
        this.userService.setUser(user);
        return user;
      }),
      catchError(() => {
        this.session.clearToken();
        return of(null);
      }),
    );
  }
}
