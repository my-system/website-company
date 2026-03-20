'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface SearchResult {
  id: string;
  title: string;
  category: string;
  href: string;
  description?: string;
  icon?: string;
}

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Mock search data
  const mockData: SearchResult[] = [
    {
      id: '1',
      title: 'Next Generation Processors',
      category: 'Products',
      href: '/products/processors',
      description: 'High-performance computing processors',
      icon: 'M9 3 2a1 1 0 000 2v14a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H6a1 1 0 00-1 1zm2 2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2z'
    },
    {
      id: '2',
      title: 'AI Development Kit',
      category: 'Products',
      href: '/products/ai-solutions',
      description: 'Complete toolkit for AI development',
      icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
    },
    {
      id: '3',
      title: 'Enterprise Solutions',
      category: 'Solutions',
      href: '/solutions/enterprise',
      description: 'Business technology solutions',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
    },
    {
      id: '4',
      title: 'Documentation',
      category: 'Resources',
      href: '/resources/documentation',
      description: 'Technical documentation and guides',
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2v-4a2 2 0 012-2h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
    },
    {
      id: '5',
      title: 'About TRAE',
      category: 'Company',
      href: '/company/about',
      description: 'Our story and mission',
      icon: 'M13 16h-1v-4h-1m1-4h1a2 2 0 012 2v4a2 2 0 01-2 2h-1m-6 4h1a2 2 0 002-2v-4a2 2 0 00-2-2h-1m-6 4h1'
    },
    {
      id: '6',
      title: 'Careers',
      category: 'Company',
      href: '/company/careers',
      description: 'Join our team',
      icon: 'M21 13.255A1 1 0 0020.945 12.25l-4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586 1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
    }
  ];

  // Handle search with debounce
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(-1);
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        const filtered = mockData.filter(item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()) ||
          item.description?.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered.slice(0, 5)); // Limit to 5 results
        setIsLoading(false);
      }, 300);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < results.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && results[selectedIndex]) {
          router.push(results[selectedIndex].href);
          handleClose();
        }
        break;
      case 'Escape':
        handleClose();
        break;
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    inputRef.current?.focus();
  };

  const handleClose = () => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
    setSelectedIndex(-1);
  };

  const handleResultClick = (result: SearchResult) => {
    router.push(result.href);
    handleClose();
  };

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative">
      {/* Search Button (when closed) */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
          title="Search (Ctrl+K)"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      )}

      {/* Search Input (when open) */}
      {isOpen && (
        <div className="relative">
          <div className="flex items-center bg-white border border-gray-300 rounded-lg shadow-lg">
            <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search products, solutions, resources..."
              className="flex-1 px-3 py-2 text-sm focus:outline-none"
              autoFocus
            />
            
            {query && (
              <button
                onClick={() => setQuery('')}
                className="mr-3 p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {(query || isLoading) && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto z-50">
              {isLoading ? (
                <div className="p-4 text-center">
                  <div className="inline-flex items-center space-x-2">
                    <svg className="animate-spin h-4 w-4 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-sm text-gray-600">Searching...</span>
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div className="py-2">
                  {results.map((result, index) => (
                    <button
                      key={result.id}
                      onClick={() => handleResultClick(result)}
                      className={`w-full flex items-start space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                        index === selectedIndex ? 'bg-primary-50' : ''
                      }`}
                    >
                      {result.icon && (
                        <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={result.icon} />
                        </svg>
                      )}
                      
                      <div className="flex-1 text-left">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900">
                            {result.title}
                          </span>
                          <span className="px-2 py-0.5 bg-gray-100 text-xs text-gray-600 rounded">
                            {result.category}
                          </span>
                        </div>
                        {result.description && (
                          <div className="text-xs text-gray-500 mt-1">
                            {result.description}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-gray-500">
                  No results found for "{query}"
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Keyboard Shortcut Hint */}
      <div className="absolute -bottom-8 left-0 text-xs text-gray-400 pointer-events-none">
        Press Ctrl+K to search
      </div>
    </div>
  );
}
