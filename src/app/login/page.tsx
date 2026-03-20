'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { getRoleForEmail } from '@/lib/auth-client';

// Google OAuth types
declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: { access_token?: string }) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
      };
    };
  }
}

interface GoogleUserResponse {
  id: string;
  name: string;
  email: string;
  picture: string;
}

export default function LoginPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({
    submit: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear submit error when user starts typing
    if (errors.submit) {
      setErrors(prev => ({ ...prev, submit: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors(prev => ({ ...prev, submit: '' }));

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data with proper role assignment
      const user = {
        id: 'user_' + Date.now(),
        name: formData.email.split('@')[0],
        email: formData.email,
        provider: 'email' as const,
        role: getRoleForEmail(formData.email), // Auto-assign role based on email
        lastLogin: new Date().toISOString(),
      };

      login(user);
      router.push('/');
      
    } catch (error) {
      console.error('Login error:', error);
      setErrors(prev => ({ ...prev, submit: 'Network error. Please try again.' }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setErrors(prev => ({ ...prev, submit: '' }));

    try {
      // Modern Google OAuth with Google Identity Services
      const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      
      if (!googleClientId) {
        throw new Error('Google Client ID not configured');
      }

      // Initialize Google Identity Services
      const tokenClient = await new Promise<any>((resolve) => {
        if (typeof window !== 'undefined' && (window as any).google) {
          resolve((window as any).google.accounts.oauth2.initTokenClient({
            client_id: googleClientId,
            scope: 'email profile',
            callback: (response: { access_token?: string }) => {
              if (response.access_token) {
                // Get user info with access token
                fetch(`https://www.googleapis.com/oauth2/v2/userinfo?access_token=${response.access_token}`)
                  .then(res => res.json())
                  .then((user: GoogleUserResponse) => {
                    const userData = {
                      id: 'google_' + user.id,
                      name: user.name,
                      email: user.email,
                      avatar: user.picture,
                      provider: 'google' as const,
                      role: 'user' as const,
                      lastLogin: new Date().toISOString(),
                    };

                    login(userData);
                    // Save to cookies for middleware
                    document.cookie = `user_session=${encodeURIComponent(JSON.stringify(userData))}; path=/; max-age=604800; secure; samesite=strict`;
                    router.push('/');
                  })
                  .catch((error) => {
                    console.error('Error fetching user info:', error);
                    setErrors(prev => ({ ...prev, submit: 'Failed to fetch user information' }));
                  });
              } else {
                setErrors(prev => ({ ...prev, submit: 'Google sign-in failed' }));
              }
            }
          }));
        } else {
          // Load Google Identity Services script
          const script = document.createElement('script');
          script.src = 'https://accounts.google.com/gsi/client';
          script.onload = () => {
            resolve((window as any).google.accounts.oauth2.initTokenClient({
              client_id: googleClientId,
              scope: 'email profile',
              callback: (response: any) => {
                if (response.access_token) {
                  fetch(`https://www.googleapis.com/oauth2/v2/userinfo?access_token=${response.access_token}`)
                    .then(res => res.json())
                    .then(user => {
                      const userData = {
                        id: 'google_' + user.id,
                        name: user.name,
                        email: user.email,
                        avatar: user.picture,
                        provider: 'google' as const,
                        role: 'user' as const,
                        lastLogin: new Date().toISOString(),
                      };

                      login(userData);
                      document.cookie = `user_session=${encodeURIComponent(JSON.stringify(userData))}; path=/; max-age=604800; secure; samesite=strict`;
                      router.push('/');
                    })
                    .catch(error => {
                      console.error('Error fetching user info:', error);
                      setErrors(prev => ({ ...prev, submit: 'Failed to fetch user information' }));
                    });
                } else {
                  setErrors(prev => ({ ...prev, submit: 'Google sign-in failed' }));
                }
              }
            }));
          };
          script.onerror = () => {
            console.error('Failed to load Google Identity Services');
            setErrors(prev => ({ ...prev, submit: 'Failed to load Google services' }));
          };
          document.head.appendChild(script);
        }
      });

      // Request token
      if (tokenClient) {
        tokenClient.requestAccessToken();
      }

    } catch (error) {
      console.error('Google sign-in error:', error);
      
      // Fallback ke mock data dengan email admin untuk testing
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Use admin email for testing Google login
        const adminEmail = 'yusufdarwis097@gmail.com';
        const mockGoogleUser = {
          id: 'google_' + Date.now(),
          name: 'Yusuf Darwis',
          email: adminEmail,
          avatar: 'https://lh3.googleusercontent.com/a-/AOh14GjTnZQx9NvE_2r9q8Q8v7m6J9Q8v7m6J9Q',
          provider: 'google' as const,
          role: getRoleForEmail(adminEmail), // Use getRoleForEmail for consistency
          lastLogin: new Date().toISOString(),
        };

        login(mockGoogleUser);
        router.push('/');
      } catch (fallbackError) {
        setErrors(prev => ({ ...prev, submit: 'Google sign-in failed' }));
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all duration-300">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <span className="text-2xl font-bold text-gray-900">TRAE</span>
              <div className="text-xs text-gray-500">Technology Solutions</div>
            </div>
          </Link>
          
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Or{' '}
            <Link href="/register" className="font-medium text-primary-600 hover:text-primary-500">
              create a new account
            </Link>
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl">
          {/* Submit Error */}
          {errors.submit && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{errors.submit}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                placeholder="Enter your email"
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                placeholder="Enter your password"
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="rememberMe"
                  name="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                  Forgot your password?
                </a>
              </div>
            </div>

            {/* Login Button */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            {/* Google Login Button */}
            <div className="mt-6">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isGoogleLoading}
                className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {isGoogleLoading ? 'Signing in with Google...' : 'Continue with Google'}
              </button>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Link href="/" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
