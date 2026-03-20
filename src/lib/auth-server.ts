// Server-only auth functions
import { cookies } from 'next/headers';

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

// Fungsi untuk menentukan role otomatis berdasarkan email
export function getRoleForEmail(email: string): UserRole {
  if (ADMIN_EMAILS.includes(email.toLowerCase())) {
    return 'admin';
  }
  return 'user'; // Default role untuk email lain
}

// Fungsi untuk mendapatkan session user dari cookies (Server Only)
export async function auth(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('user_session');
    
    if (!userCookie?.value) {
      return null;
    }

    // Parse user data dari cookie dengan error handling
    let userData;
    try {
      userData = JSON.parse(userCookie.value);
    } catch (parseError) {
      console.error('Error parsing user cookie:', parseError);
      return null;
    }
    
    // Validasi basic structure
    if (!userData || typeof userData !== 'object') {
      return null;
    }
    
    if (!userData.id || !userData.email || !userData.name) {
      return null;
    }

    return userData as User;
  } catch (error) {
    console.error('Error parsing user session:', error);
    return null;
  }
}

// Fungsi untuk membuat session cookie
export function createSessionCookie(user: User): string {
  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    provider: user.provider,
    role: user.role,
    lastLogin: user.lastLogin,
  };

  return JSON.stringify(sessionData);
}

// Fungsi untuk mendapatkan current user ID (Server Only)
export async function getCurrentUserId(): Promise<string | null> {
  const user = await auth();
  return user?.id || null;
}

// Fungsi untuk check apakah user authenticated (Server Only)
export async function isAuthenticated(): Promise<boolean> {
  const user = await auth();
  return user !== null;
}

// Fungsi untuk check user role (Server Only)
export async function hasRole(role: UserRole): Promise<boolean> {
  const user = await auth();
  return user?.role === role;
}

// Fungsi untuk check apakah user memiliki permission (Server Only)
export async function hasPermission(permission: string): Promise<boolean> {
  const user = await auth();
  if (!user) return false;
  
  const permissions = ROLE_PERMISSIONS[user.role] || [];
  return permissions.some(p => p === permission) || permissions.some(p => p === '*');
}

// Fungsi untuk check apakah user adalah admin (Server Only)
export async function isAdmin(): Promise<boolean> {
  return await hasRole('admin');
}

// Fungsi untuk validate session integrity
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

// Fungsi untuk refresh session (Server Only)
export async function refreshSession(): Promise<User | null> {
  const user = await auth();
  if (user) {
    // Update last login time
    user.lastLogin = new Date().toISOString();
    return user;
  }
  return null;
}
