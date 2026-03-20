// Client-safe auth functions (no server-only imports)

// User roles
export type UserRole = 'user' | 'admin' | 'moderator' | 'developer';

// User interface untuk session
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google' | 'email';
  role: UserRole;
  lastLogin: string;
}

// Role permissions
export const ROLE_PERMISSIONS = {
  user: ['read:profile', 'read:dashboard', 'update:profile'] as const,
  moderator: ['read:profile', 'read:dashboard', 'update:profile', 'moderate:content'] as const,
  developer: ['read:profile', 'read:dashboard', 'update:profile', 'moderate:content', 'access:api', 'deploy:project'] as const,
  admin: ['*'] as const // Admin has all permissions
};

// Admin emails - otomatis dapat role admin
export const ADMIN_EMAILS = [
  'yusufdarwis097@gmail.com'
];

// Fungsi untuk menentukan role otomatis berdasarkan email (Client Safe)
export function getRoleForEmail(email: string): UserRole {
  if (ADMIN_EMAILS.includes(email.toLowerCase())) {
    return 'admin';
  }
  return 'user'; // Default role untuk email lain
}

// Fungsi untuk validate session integrity (Client Safe)
export function validateSession(user: any): user is User {
  return (
    user &&
    typeof user === 'object' &&
    typeof user.id === 'string' &&
    typeof user.email === 'string' &&
    typeof user.name === 'string' &&
    ['google', 'email'].includes(user.provider) &&
    ['user', 'admin', 'moderator', 'developer'].includes(user.role)
  );
}

// Client-side permission check (based on session data)
export function hasPermissionClient(user: User | null, permission: string): boolean {
  if (!user) return false;
  
  const permissions = ROLE_PERMISSIONS[user.role] || [];
  return permissions.some(p => p === permission) || permissions.some(p => p === '*');
}

// Client-side role check
export function hasRoleClient(user: User | null, role: UserRole): boolean {
  return user?.role === role;
}

// Client-side admin check
export function isAdminClient(user: User | null): boolean {
  return hasRoleClient(user, 'admin');
}
