'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import { getRoleForEmail, validateSession, hasPermissionClient, hasRoleClient, isAdminClient } from '@/lib/auth-client';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google' | 'email';
  role: 'user' | 'admin' | 'moderator' | 'developer';
  lastLogin: string;
  bio?: string;
}

interface AuthState {
  user: User | null;
  users: User[]; // Multi-account support
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (user: User) => void;
  logout: () => void;
  switchAccount: (userId: string) => void;
  addAccount: (user: User) => void;
  removeAccount: (userId: string) => void;
  updateProfile: (updates: Partial<User>) => void;
  changeRole: (newRole: User['role']) => Promise<boolean>;
  getAvailableRoles: () => User['role'][];
  // NextAuth methods
  signInWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [state, setState] = useState<AuthState>({
    user: null,
    users: [],
    isLoading: true,
    isAuthenticated: false,
  });

  // Sync with NextAuth session
  useEffect(() => {
    if (status === 'loading') return;

    if (session?.user) {
      // Convert NextAuth user to our User interface
      const userEmail = session.user.email || '';
      const user: User = {
        id: session.user.id || '',
        name: session.user.name || '',
        email: userEmail,
        avatar: session.user.image || undefined,
        provider: 'google',
        role: getRoleForEmail(userEmail), // Always use getRoleForEmail for consistency
        lastLogin: session.user.lastLogin || new Date().toISOString(),
      };

      setState({
        user,
        users: [user],
        isLoading: false,
        isAuthenticated: true,
      });
    } else {
      setState({
        user: null,
        users: [],
        isLoading: false,
        isAuthenticated: false,
      });
    }
  }, [session, status]);

  const login = (user: User) => {
    setState(prev => {
      const existingUserIndex = prev.users.findIndex(u => u.id === user.id);
      let updatedUsers: User[];
      
      if (existingUserIndex >= 0) {
        // Update existing user
        updatedUsers = prev.users.map((u, index) => 
          index === existingUserIndex 
            ? { ...u, ...user, lastLogin: new Date().toISOString() }
            : u
        );
      } else {
        // Add new user
        updatedUsers = [...prev.users, { ...user, lastLogin: new Date().toISOString() }];
      }

      return {
        ...prev,
        user: { ...user, lastLogin: new Date().toISOString() },
        users: updatedUsers,
        isAuthenticated: true,
      };
    });
  };

  const logout = () => {
    // Use NextAuth signOut
    signOut();
  };

  const signInWithGoogle = async () => {
    await signIn('google', { callbackUrl: '/' });
  };

  const switchAccount = (userId: string) => {
    const user = state.users.find(u => u.id === userId);
    if (user) {
      setState(prev => ({
        ...prev,
        user: { ...user, lastLogin: new Date().toISOString() },
        isAuthenticated: true,
      }));
    }
  };

  const addAccount = (user: User) => {
    setState(prev => {
      const userExists = prev.users.some(u => u.id === user.id);
      if (!userExists) {
        return {
          ...prev,
          users: [...prev.users, { ...user, lastLogin: new Date().toISOString() }],
        };
      }
      return prev;
    });
  };

  const removeAccount = (userId: string) => {
    setState(prev => {
      const updatedUsers = prev.users.filter(u => u.id !== userId);
      const currentUser = prev.user?.id === userId ? null : prev.user;
      
      return {
        ...prev,
        user: currentUser,
        users: updatedUsers,
        isAuthenticated: !!currentUser,
      };
    });
  };

  const updateProfile = (updates: Partial<User>) => {
    setState(prev => {
      if (!prev.user) return prev;
      
      const updatedUser = { ...prev.user, ...updates };
      const updatedUsers = prev.users.map(u => 
        u.id === updatedUser.id ? updatedUser : u
      );
      
      return {
        ...prev,
        user: updatedUser,
        users: updatedUsers
      };
    });
  };

  const changeRole = async (newRole: User['role']): Promise<boolean> => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));
      
      // Simulate API call untuk role change
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update current user role
      setState(prev => {
        if (!prev.user) return prev;
        
        const updatedUser = { ...prev.user, role: newRole };
        const updatedUsers = prev.users.map(u => 
          u.id === updatedUser.id ? updatedUser : u
        );
        
        return {
          ...prev,
          user: updatedUser,
          users: updatedUsers,
          isLoading: false
        };
      });
      
      return true;
    } catch (error) {
      console.error('Error changing role:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      return false;
    }
  };

  const getAvailableRoles = (): User['role'][] => {
    if (!state.user) return [];
    
    // Role hierarchy - admin can access all roles
    if (state.user.role === 'admin') {
      return ['user', 'moderator', 'developer', 'admin'];
    }
    
    // Developer can switch to user and moderator
    if (state.user.role === 'developer') {
      return ['user', 'moderator', 'developer'];
    }
    
    // Moderator can switch to user
    if (state.user.role === 'moderator') {
      return ['user', 'moderator'];
    }
    
    // Regular user can only be user
    return ['user'];
  };

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    signInWithGoogle,
    switchAccount,
    addAccount,
    removeAccount,
    updateProfile,
    changeRole,
    getAvailableRoles,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
