'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function AccountSwitcher() {
  const { user, users, switchAccount, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  if (!user || users.length <= 1) return null;

  return (
    <div className="relative">
      {/* Current User Avatar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-1 rounded hover:bg-gray-100 transition-colors"
        title="Switch accounts"
      >
        <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <span>{user.name.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <svg
          className={`w-3 h-3 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7" />
        </svg>
      </button>

      {/* Account Switcher Dropdown */}
      {isOpen && (
        <>
          <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
            {/* Header */}
            <div className="px-3 py-2 border-b border-gray-100">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Switch Account</div>
            </div>

            {/* Account List */}
            <div className="max-h-64 overflow-y-auto">
              {users.map((account) => (
                <button
                  key={account.id}
                  onClick={() => {
                    switchAccount(account.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2 hover:bg-gray-50 transition-colors ${
                    account.id === user.id ? 'bg-primary-50' : ''
                  }`}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                    {account.avatar ? (
                      <img
                        src={account.avatar}
                        alt={account.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span>{account.name.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium text-gray-900">{account.name}</div>
                    <div className="text-xs text-gray-500">{account.email}</div>
                    <div className="text-xs text-gray-400">
                      {account.provider === 'google' ? 'Google' : 'Email'} • {account.lastLogin ? new Date(account.lastLogin).toLocaleDateString() : 'Never'}
                    </div>
                  </div>
                  {account.id === user.id && (
                    <div className="text-xs text-primary-600 font-medium">Current</div>
                  )}
                </button>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-100 mt-2 pt-2">
              <button
                onClick={() => {
                  // Open add account modal or redirect to login
                  setIsOpen(false);
                  // Implement add account logic
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-primary-600 hover:bg-primary-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Add Account</span>
              </button>
            </div>
          </div>

          {/* Overlay */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
        </>
      )}
    </div>
  );
}
