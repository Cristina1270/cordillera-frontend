import { UserRole } from './role.models';

export interface User {
  id: number;
  nombre: string;
  email: string;
  rol: UserRole;
  telefono?: string;
  direccion?: string;
}
