import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

import { SessionService } from '../services/session.service';

@Injectable({ providedIn: 'root' })
export class GuestGuard implements CanActivate {
  constructor(private session: SessionService, private router: Router) {}

  canActivate(): boolean {
    // Si ya hay sesión activa, no tiene sentido mostrar login/registro
    if (this.session.hasToken()) {
      this.router.navigate(['/client/home']);
      return false;
    }
    return true;
  }
}
