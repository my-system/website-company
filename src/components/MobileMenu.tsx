'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import UserMenu from './UserMenu';

interface MobileMenuItem {
  title: string;
  href: string;
  description?: string;
  icon?: string;
  badge?: string;
  children?: MobileMenuItem[];
}

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const pathname = usePathname();
  const { user } = useAuth();

  // Mobile menu structure
  const menuItems: MobileMenuItem[] = [
    {
      title: 'Products',
      href: '/products',
      icon: 'M9 3 2a1 1 0 000 2v14a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H6a1 1 0 00-1 1zm2 2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2z',
      children: [
        {
          title: 'Processors',
          href: '/products/processors',
          description: 'High-performance computing processors',
          icon: 'M9 3 2a1 1 0 000 2v14a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H6a1 1 0 00-1 1zm2 2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2z'
        },
        {
          title: 'Graphics Cards',
          href: '/products/graphics',
          description: 'Advanced graphics solutions',
          icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586 1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
        },
        {
          title: 'AI Solutions',
          href: '/products/ai-solutions',
          description: 'Artificial intelligence hardware',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
        }
      ]
    },
    {
      title: 'Solutions',
      href: '/solutions',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2V2M7 7h10',
      children: [
        {
          title: 'Gaming',
          href: '/solutions/gaming',
          description: 'Gaming hardware and software',
          icon: 'M11 4a2 2 0 114 0v1a1 1 0 011 1h1a1 1 0 011 1v1a2 2 0 01-2 2v8a2 2 0 002 2h1a1 1 0 001-1v-1a2 2 0 01-2-2V7a2 2 0 012-2h-1a2 2 0 00-2 2v1a2 2 0 012 2z'
        },
        {
          title: 'Data Center',
          href: '/solutions/data-center',
          description: 'Enterprise data center solutions',
          icon: 'M5 12h14M5 12a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2z'
        },
        {
          title: 'AI & Machine Learning',
          href: '/solutions/ai-ml',
          description: 'ML platforms and tools',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
        }
      ]
    },
    {
      title: 'Resources',
      href: '/resources',
      icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2z',
      children: [
        {
          title: 'Blog',
          href: '/resources/blog',
          description: 'Latest news and insights',
          icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2z'
        },
        {
          title: 'Documentation',
          href: '/resources/documentation',
          description: 'Technical documentation',
          icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2v-4a2 2 0 012-2h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
        },
        {
          title: 'Support',
          href: '/resources/support',
          description: 'Help and support center',
          icon: 'M18.364 5.636l-3.536 3.536M21 12h-8m-1 4h8m-9 4H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
        }
      ]
    },
    {
      title: 'Company',
      href: '/company',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
      children: [
        {
          title: 'About Us',
          href: '/company/about',
          description: 'Our story and mission',
          icon: 'M13 16h-1v-4h-1m1-4h1a2 2 0 012 2v4a2 2 0 01-2 2h-1m-6 4h1a2 2 0 002-2v-4a2 2 0 00-2-2h-1m-6 4h1'
        },
        {
          title: 'Careers',
          href: '/company/careers',
          description: 'Join our team',
          badge: 'Hiring',
          icon: 'M21 13.255A1 1 0 0020.945 12.25l-4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586 1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
        },
        {
          title: 'Contact',
          href: '/company/contact',
          description: 'Get in touch with us',
          icon: 'M3 8l7.89 5.26a2 2 0 002.83 0l6.52 6.52H21a2 2 0 002-2v-6a2 2 0 00-2-2H3a2 2 0 00-2 2v6a2 2 0 002 2z'
        }
      ]
    }
  ];

  const toggleSection = (title: string) => {
    setExpandedSections(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isSectionExpanded = (title: string) => {
    return expandedSections.includes(title);
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  const renderMenuItem = (item: MobileMenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = isSectionExpanded(item.title);

    return (
      <div key={item.title} style={{ marginLeft: `${level * 16}px` }}>
        <Link
          href={item.href}
          className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
            isActive(item.href)
              ? 'bg-primary-50 text-primary-600'
              : 'hover:bg-gray-50 text-gray-900'
          }`}
          onClick={() => {
            if (hasChildren) {
              toggleSection(item.title);
            } else {
              setIsOpen(false);
            }
          }}
        >
          <div className="flex items-center space-x-3">
            {item.icon && (
              <svg className="w-5 h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            )}
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium">{item.title}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 bg-primary-600 text-white text-xs font-medium rounded">
                    {item.badge}
                  </span>
                )}
              </div>
              {item.description && (
                <div className="text-xs text-gray-500">{item.description}</div>
              )}
            </div>
            {hasChildren && (
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  isExpanded ? 'transform rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7" />
              </svg>
            )}
          </div>
        </Link>

        {/* Render children if expanded */}
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute right-0 top-0 h-full w-80 max-w-full bg-white shadow-xl overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-4 space-y-2">
              {menuItems.map(item => renderMenuItem(item))}

              {/* User Section */}
              {user && (
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <div className="px-3 py-2">
                    <UserMenu />
                  </div>
                </div>
              )}

              {/* Login Button */}
              {!user && (
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <Link
                    href="/login"
                    className="block mx-3 px-4 py-3 text-center bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign In
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
