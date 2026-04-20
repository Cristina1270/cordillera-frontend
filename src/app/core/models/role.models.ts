export type UserRole =
  | 'ADMIN'
  | 'BODEGUERO'
  | 'CAJERO'
  | 'SUPERVISOR_FINANCIERO'
  | 'AGENTE_SOPORTE'
  | 'CLIENTE';

export const ALLOWED_ROLE: UserRole = 'CLIENTE';
