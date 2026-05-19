import { UserRole } from './types';

export interface UserSession {
  id: string;
  correo: string;
  nombre: string;
  rol: UserRole;
}

const mockUsers: Record<string, UserSession> = {
  'operador@smartcity.local': { id: 'user-operador', correo: 'operador@smartcity.local', nombre: 'Operador Control', rol: 'operador' },
  'analista@smartcity.local': { id: 'user-analista', correo: 'analista@smartcity.local', nombre: 'Analista Urbano', rol: 'analista' },
  'admin@smartcity.local': { id: 'user-admin', correo: 'admin@smartcity.local', nombre: 'Administrador', rol: 'administrador' }
};

export function getCurrentUser(email?: string): UserSession | null {
  if (!email) return null;
  return mockUsers[email] ?? null;
}

export function requireRole(user: UserSession | null, roles: UserRole[]) {
  if (!user) {
    throw new Error('Unauthorized');
  }
  if (!roles.includes(user.rol)) {
    throw new Error('Forbidden');
  }
  return user;
}
