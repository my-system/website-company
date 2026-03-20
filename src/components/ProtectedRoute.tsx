'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string[];
  requiredPermissions?: string[];
  redirectTo?: string;
}

export function ProtectedRoute({ 
  children, 
  requiredRole = [], 
  requiredPermissions = [],
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;

    const checkAccess = async () => {
      // If not authenticated and access is required
      if (!session && (requiredRole.length > 0 || requiredPermissions.length > 0)) {
        router.push(`${redirectTo}?redirect=${encodeURIComponent(window.location.pathname)}`);
        return;
      }

      // If authenticated, check role and permissions
      if (session) {
        const hasRequiredRole = requiredRole.length === 0 || 
          requiredRole.some(role => session.user?.role === role);

        const hasRequiredPermission = requiredPermissions.length === 0 || 
          checkPermissions(session.user?.role || 'user', requiredPermissions);

        if (!hasRequiredRole || !hasRequiredPermission) {
          router.push('/unauthorized');
          return;
        }
      }

      setHasAccess(true);
      setIsLoading(false);
    };

    checkAccess();
  }, [session, status, requiredRole, requiredPermissions, redirectTo, router]);

  // Show loading state
  if (isLoading || status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // Show children if access is granted
  return hasAccess ? <>{children}</> : null;
}

function checkPermissions(userRole: string, requiredPermissions: string[]): boolean {
  // Admin has all permissions
  if (userRole === 'admin') return true;

  const rolePermissions: Record<string, string[]> = {
    developer: ['read:profile', 'read:dashboard', 'update:profile', 'moderate:content', 'access:api', 'deploy:project'],
    moderator: ['read:profile', 'read:dashboard', 'update:profile', 'moderate:content'],
    user: ['read:profile', 'read:dashboard', 'update:profile'],
  };

  const userPermissions = rolePermissions[userRole] || [];
  
  return requiredPermissions.every(permission => userPermissions.includes(permission));
}
