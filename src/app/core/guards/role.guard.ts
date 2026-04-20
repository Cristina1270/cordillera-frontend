import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

import { UserService } from '../services/user.service';
import { ALLOWED_ROLE } from '../models/role.models';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private userService: UserService, private router: Router) {}

  canActivate(): boolean {
    const user = this.userService.getUserSnapshot();

    // AuthGuard garantiza que el user está en memoria antes de que este guard ejecute.
    // Si aun así es null o el rol no es CLIENTE, bloquea el acceso.
    if (user?.rol === ALLOWED_ROLE) {
      return true;
    }

    this.router.navigate(['/auth/login']);
    return false;
  }
}
