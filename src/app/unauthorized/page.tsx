'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

function UnauthorizedPageContent() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState(10);

  const message = searchParams.get('message') || 'You do not have permission to access this page.';
  const requiredRole = searchParams.get('required_role');
  const userRole = searchParams.get('user_role');
  const redirectPath = searchParams.get('redirect');

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return '🔴';
      case 'developer': return '🟣';
      case 'moderator': return '🔵';
      case 'user': return '🟢';
      default: return '⚪';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'text-red-600 bg-red-50 border-red-200';
      case 'developer': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'moderator': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'user': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const handleGoBack = () => {
    if (redirectPath) {
      router.push('/');
    } else {
      router.back();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Error Icon */}
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
            <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 2.502-3.474V7.526c0-1.807-1.667-3.474-2.502-3.474H4.526c-1.807 0-3.474.667-3.474 2.502v4.474c0 1.807.667 3.474 2.502 3.474h13.856c1.54 0 2.502 1.667 2.502 3.474v-4.474z" />
            </svg>
          </div>
        </div>

        {/* Error Message */}
        <div className="bg-white shadow-xl rounded-lg p-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Access Denied</h1>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 text-sm font-medium">{message}</p>
            </div>

            {/* Role Comparison */}
            {requiredRole && userRole && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Role Requirements:</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Required:</span>
                    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(requiredRole)}`}>
                      <span>{getRoleIcon(requiredRole)}</span>
                      <span>{requiredRole.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Your Role:</span>
                    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(userRole)}`}>
                      <span>{getRoleIcon(userRole)}</span>
                      <span>{userRole.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* User Info */}
            {user && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="text-sm font-semibold text-blue-900 mb-3">Current User:</h3>
                <div className="flex items-center space-x-3">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                    alt={user.name}
                  />
                  <div className="text-left">
                    <div className="text-sm font-medium text-blue-900">{user.name}</div>
                    <div className="text-xs text-blue-700">{user.email}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        user.role === 'admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'developer' ? 'bg-purple-100 text-purple-800' :
                        user.role === 'moderator' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {user.role?.toUpperCase()}
                      </span>
                      <span className="text-xs text-blue-600">
                        {user.provider === 'google' ? 'Google Account' : 'Email Account'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleGoBack}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Go Back
              </button>

              {user ? (
                <Link
                  href="/settings"
                  className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  View Settings
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>

            {/* Auto-redirect Countdown */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Auto-redirecting in <span className="font-bold text-blue-600">{countdown}</span> seconds...
              </p>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Need Help?</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.657 2.228-3 2.228-3s-1.679-2.228-3-2.228c-1.657 0-3 1.657-3 3v3.549c0 .549.451 1 .99 1h3.549c.549 0 .99-.451.99-1V9c0-.549-.451-.99-.99-.99H8.228c-.549 0-.99.451-.99.99v3.549c0 .549.451.99.99 1h3.549c.549 0 .99-.451.99-.99V9z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">Contact Administrator</h4>
                <p className="text-xs text-gray-500">If you believe this is an error, contact your system administrator.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 19 7.5 19s3.332-.523 4.5-1.253V6.253z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">Request Access</h4>
                <p className="text-xs text-gray-500">Submit an access request if you need elevated permissions.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h1m1-4v4m0 0h4m-4 4h4" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">View Documentation</h4>
                <p className="text-xs text-gray-500">Learn more about role permissions and access levels.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UnauthorizedPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 border-blue-600"></div>
      </div>
    }>
      <UnauthorizedPageContent />
    </Suspense>
  );
}
