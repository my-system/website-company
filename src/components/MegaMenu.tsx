'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

interface FeaturedItem {
  title: string;
  description: string;
  image: string;
  href: string;
  badge?: string;
}

interface MegaMenuSection {
  title: string;
  items: Array<{
    title: string;
    href: string;
    description?: string;
    icon?: string;
  }>;
}

interface MegaMenuProps {
  title: string;
  sections: MegaMenuSection[];
  featured?: FeaturedItem[];
  isActive?: boolean;
}

export default function MegaMenu({ title, sections, featured, isActive }: MegaMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Handle mouse enter dengan delay
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  // Handle mouse leave dengan delay
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200); // 200ms delay untuk mega menu
  };

  // Cleanup timeout
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Menu Utama */}
      <button
        className={`flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 ${
          isActive
            ? 'text-primary-600'
            : 'text-gray-900 hover:text-primary-600'
        }`}
      >
        {title}
        {/* Arrow Icon */}
        <svg
          className={`ml-1 w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7" />
        </svg>
      </button>

      {/* Mega Menu Panel */}
      {isOpen && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-screen max-w-6xl bg-white rounded-2xl shadow-2xl border border-gray-200 py-6 z-50">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-50 rounded-2xl"></div>
          
          <div className="relative z-10">
            <div className="grid grid-cols-12 gap-8">
              {/* Menu Sections */}
              <div className="col-span-8">
                <div className="grid grid-cols-3 gap-8">
                  {sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="space-y-4">
                      {/* Section Title */}
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                        {section.title}
                      </h3>
                      
                      {/* Section Items */}
                      <div className="space-y-2">
                        {section.items.map((item, itemIndex) => (
                          <Link
                            key={itemIndex}
                            href={item.href}
                            className="group flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                            onClick={() => setIsOpen(false)}
                          >
                            {/* Icon */}
                            {item.icon && (
                              <div className="flex-shrink-0 w-5 h-5 text-primary-600 mt-0.5">
                                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                </svg>
                              </div>
                            )}
                            
                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                                {item.title}
                              </div>
                              {item.description && (
                                <div className="text-xs text-gray-500 mt-1">
                                  {item.description}
                                </div>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Content */}
              {featured && featured.length > 0 && (
                <div className="col-span-4">
                  <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                      Featured
                    </h3>
                    <div className="space-y-4">
                      {featured.map((item, index) => (
                        <Link
                          key={index}
                          href={item.href}
                          className="group block"
                          onClick={() => setIsOpen(false)}
                        >
                          <div className="relative overflow-hidden rounded-lg">
                            {/* Image */}
                            <div className="aspect-video bg-gray-200 rounded-lg mb-3 overflow-hidden">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              {/* Badge */}
                              {item.badge && (
                                <div className="absolute top-2 right-2 px-2 py-1 bg-primary-600 text-white text-xs font-medium rounded">
                                  {item.badge}
                                </div>
                              )}
                            </div>
                            
                            {/* Content */}
                            <div className="space-y-1">
                              <h4 className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                                {item.title}
                              </h4>
                              <p className="text-xs text-gray-600 line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mega Menu Arrow */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-l border-t border-gray-200 rotate-45"></div>
        </div>
      )}
    </div>
  );
}
