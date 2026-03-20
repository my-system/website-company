'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

interface RoleSwitcherProps {
  onRoleChange?: (newRole: string) => void;
  showLabel?: boolean;
  compact?: boolean;
}

export default function RoleSwitcher({ 
  onRoleChange, 
  showLabel = true, 
  compact = false 
}: RoleSwitcherProps) {
  const { user, changeRole, getAvailableRoles } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [selectedRole, setSelectedRole] = useState(user?.role || 'user');

  const availableRoles = getAvailableRoles();

  useEffect(() => {
    setSelectedRole(user?.role || 'user');
  }, [user?.role]);

  const handleRoleChange = async (newRole: string) => {
    if (newRole === selectedRole || isChanging) return;
    
    setIsChanging(true);
    try {
      const success = await changeRole(newRole as any);
      if (success) {
        setSelectedRole(newRole as 'user' | 'admin' | 'moderator' | 'developer');
        setIsOpen(false);
        onRoleChange?.(newRole);
      }
    } catch (error) {
      console.error('Error changing role:', error);
    } finally {
      setIsChanging(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800 border-red-300';
      case 'developer': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'moderator': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'user': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
      case 'developer': return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 16-4M10 20l4 16m4-16l4 16" />
        </svg>
      );
      case 'moderator': return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4m6 2l2-2-4" />
        </svg>
      );
      case 'user': return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      );
      default: return null;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrator';
      case 'developer': return 'Developer';
      case 'moderator': return 'Moderator';
      case 'user': return 'User';
      default: return role;
    }
  };

  if (compact) {
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={isChanging || availableRoles.length <= 1}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
            isChanging ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'
          } ${getRoleColor(selectedRole)}`}
        >
          {getRoleIcon(selectedRole)}
          <span className="text-sm font-medium">
            {getRoleLabel(selectedRole)}
          </span>
          {availableRoles.length > 1 && (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </button>

        {isOpen && availableRoles.length > 1 && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div className="py-1">
              {availableRoles.map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleChange(role)}
                  disabled={isChanging || role === selectedRole}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                    role === selectedRole ? 'bg-gray-100' : ''
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {getRoleIcon(role)}
                    <div>
                      <div className="font-medium">{getRoleLabel(role)}</div>
                      {role === selectedRole && (
                        <div className="text-xs text-green-600">Current</div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {showLabel && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Current Role
        </label>
      )}
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={isChanging || availableRoles.length <= 1}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-colors ${
            isChanging ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'
          } ${getRoleColor(selectedRole)}`}
        >
          <div className="flex items-center space-x-3">
            {getRoleIcon(selectedRole)}
            <div className="text-left">
              <div className="font-medium">{getRoleLabel(selectedRole)}</div>
              <div className="text-sm opacity-75">
                {selectedRole === 'admin' && 'Full system access'}
                {selectedRole === 'developer' && 'Developer access'}
                {selectedRole === 'moderator' && 'Content moderation'}
                {selectedRole === 'user' && 'Standard user access'}
              </div>
            </div>
          </div>
          
          {availableRoles.length > 1 && (
            <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </button>

        {isOpen && availableRoles.length > 1 && (
          <div className="absolute right-0 mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div className="py-2">
              {availableRoles.map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleChange(role)}
                  disabled={isChanging || role === selectedRole}
                  className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                    role === selectedRole ? 'bg-gray-100' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getRoleIcon(role)}
                      <div>
                        <div className="font-medium">{getRoleLabel(role)}</div>
                        <div className="text-sm text-gray-500">
                          {role === 'admin' && 'Full system access'}
                          {role === 'developer' && 'Developer access'}
                          {role === 'moderator' && 'Content moderation'}
                          {role === 'user' && 'Standard user access'}
                        </div>
                      </div>
                    </div>
                    {role === selectedRole && (
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-xs text-green-600 font-medium">Active</span>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {isChanging && (
        <div className="mt-2 text-sm text-blue-600 flex items-center">
          <svg className="animate-spin h-4 w-4 mr-2 border-2 border-blue-600 border-t-transparent rounded-full" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0112 20c5.523 0 9.96-4.471 9.96-9.957V8c0-5.523-4.437-10-9.96-10z" />
          </svg>
          Switching role...
        </div>
      )}
    </div>
  );
}
