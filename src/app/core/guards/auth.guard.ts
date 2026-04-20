import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { SessionService } from '../services/session.service';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(
    private session: SessionService,
    private userService: UserService,
    private authService: AuthService,
    private router: Router,
  ) {}

  canActivate(): Observable<boolean> | boolean {
    // Sin token: redirige a login de inmediato
    if (!this.session.hasToken()) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    // User ya en memoria (login reciente): pasa directamente
    if (this.userService.getUserSnapshot()) {
      return true;
    }

    // Token existe pero user no está en memoria (recarga de página):
    // restaura la sesión llamando a GET /api/auth/me antes de activar la ruta
    return this.authService.restoreSession().pipe(
      map(user => {
        if (!user) {
          this.router.navigate(['/auth/login']);
          return false;
        }
        return true;
      }),
    );
  }
}
