'use client';

import { useEffect, useCallback } from 'react';

interface Shortcut {
  key: string;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  action: () => void;
  description: string;
}

export function useKeyboardShortcuts(shortcuts: Shortcut[]) {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const { key, ctrlKey, shiftKey, altKey } = event;

    const matchingShortcut = shortcuts.find(shortcut => 
      shortcut.key.toLowerCase() === key.toLowerCase() &&
      !!shortcut.ctrlKey === ctrlKey &&
      !!shortcut.shiftKey === shiftKey &&
      !!shortcut.altKey === altKey
    );

    if (matchingShortcut) {
      event.preventDefault();
      matchingShortcut.action();
    }
  }, [shortcuts]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
}

export const commonShortcuts = {
  search: {
    key: 'k',
    ctrlKey: true,
    description: 'Search'
  },
  home: {
    key: 'h',
    altKey: true,
    description: 'Go to Home'
  },
  products: {
    key: 'p',
    altKey: true,
    description: 'Products'
  },
  solutions: {
    key: 's',
    altKey: true,
    description: 'Solutions'
  },
  resources: {
    key: 'r',
    altKey: true,
    description: 'Resources'
  },
  company: {
    key: 'c',
    altKey: true,
    description: 'Company'
  },
  login: {
    key: 'l',
    altKey: true,
    description: 'Login'
  },
  theme: {
    key: 't',
    altKey: true,
    description: 'Toggle Theme'
  }
};
