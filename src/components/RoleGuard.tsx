'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { hasRoleClient, hasPermissionClient, UserRole } from '@/lib/auth-client';
import { useAuth } from '@/contexts/AuthContext';

interface RoleGuardProps {
  children: ReactNode;
  roles?: string[];
  permissions?: string[];
  fallback?: ReactNode;
  redirectTo?: string;
}

export default function RoleGuard({ 
  children, 
  roles = [], 
  permissions = [], 
  fallback = null,
  redirectTo = '/unauthorized'
}: RoleGuardProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuthorization = async () => {
      try {
        if (!isAuthenticated || !user) {
          // User not authenticated
          router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
          return;
        }

        // Check role-based access
        if (roles.length > 0) {
          const hasRequiredRole = roles.some(role => hasRoleClient(user, role as UserRole));
          if (!hasRequiredRole) {
            if (fallback) {
              setIsAuthorized(false);
              setIsLoading(false);
              return;
            }
            router.push(`${redirectTo}?message=Insufficient role`);
            return;
          }
        }

        // Check permission-based access
        if (permissions.length > 0) {
          const hasRequiredPermission = permissions.some(permission => 
            user.role === 'admin' || // Admin has all permissions
            permission === 'read:profile' || // Basic permissions for all authenticated users
            permission === 'read:dashboard' ||
            permission === 'update:profile'
          );
          
          if (!hasRequiredPermission) {
            if (fallback) {
              setIsAuthorized(false);
              setIsLoading(false);
              return;
            }
            router.push(`${redirectTo}?message=Insufficient permissions`);
            return;
          }
        }

        // User is authorized
        setIsAuthorized(true);
        setIsLoading(false);
      } catch (error) {
        console.error('Error checking authorization:', error);
        setIsLoading(false);
      }
    };

    checkAuthorization();
  }, [roles, permissions, fallback, redirectTo, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthorized && fallback) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

// Higher-order component for role-based protection
export function withRoleGuard<P extends object>(
  Component: React.ComponentType<P>,
  options: Omit<RoleGuardProps, 'children'>
) {
  return function ProtectedComponent(props: P) {
    return (
      <RoleGuard {...options}>
        <Component {...props} />
      </RoleGuard>
    );
  };
}

// Hook for checking permissions in components
export function usePermissions() {
  const { user } = useAuth();
  const [permissions, setPermissions] = useState<string[]>([]);

  useEffect(() => {
    if (user) {
      // Get user permissions based on role
      const userPermissions = user.role === 'admin' 
        ? ['*'] // Admin has all permissions
        : user.role === 'developer'
        ? ['read:profile', 'read:dashboard', 'update:profile', 'moderate:content', 'access:api', 'deploy:project']
        : user.role === 'moderator'
        ? ['read:profile', 'read:dashboard', 'update:profile', 'moderate:content']
        : ['read:profile', 'read:dashboard', 'update:profile']; // User role
        
      setPermissions(userPermissions);
    }
  }, [user]);

  const checkPermission = (permission: string) => {
    return permissions.includes('*') || permissions.includes(permission);
  };

  const checkRole = (role: string) => {
    return user?.role === role;
  };

  return {
    user,
    permissions,
    isAdmin: user?.role === 'admin',
    isModerator: user?.role === 'moderator',
    isDeveloper: user?.role === 'developer',
    isUser: user?.role === 'user',
    checkPermission,
    checkRole
  };
}
