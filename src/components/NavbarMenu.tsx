'use client';

import { usePathname } from 'next/navigation';
import MegaMenu from './MegaMenu';

export default function NavbarMenu() {
  const pathname = usePathname();

  // Fungsi untuk mengecek apakah route aktif
  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  // Struktur menu dengan featured content
  const menuItems = [
    {
      title: 'Products',
      isActive: isActive('/products'),
      sections: [
        {
          title: 'Hardware',
          items: [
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
              title: 'Motherboards',
              href: '/products/motherboards',
              description: 'System integration solutions',
              icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
            }
          ]
        },
        {
          title: 'Software',
          items: [
            {
              title: 'AI Solutions',
              href: '/products/ai-solutions',
              description: 'Artificial intelligence software',
              icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
            },
            {
              title: 'Development Tools',
              href: '/products/dev-tools',
              description: 'Developer utilities and SDKs',
              icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
            },
            {
              title: 'Drivers',
              href: '/products/drivers',
              description: 'Hardware drivers and updates',
              icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 19 7.5 19s3.332-.523 4.5-1.747V6.253zm0 13C10.832 18.477 9.246 19 7.5 19s-3.332-.523-4.5-1.747V6.253C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253v13z'
            }
          ]
        }
      ],
      featured: [
        {
          title: 'Next Gen Processor',
          description: 'Experience the future of computing with our latest processor technology.',
          image: 'https://images.unsplash.com/photo-15187092688052-4e3c1b3c5db?w=400',
          href: '/products/next-gen',
          badge: 'New'
        },
        {
          title: 'AI Development Kit',
          description: 'Complete toolkit for developing AI-powered applications.',
          image: 'https://images.unsplash.com/photo-1555949965-7b5c7d707f78?w=400',
          href: '/products/ai-dev-kit',
          badge: 'Popular'
        }
      ]
    },
    {
      title: 'Solutions',
      isActive: isActive('/solutions'),
      sections: [
        {
          title: 'Industries',
          items: [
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
              title: 'Enterprise',
              href: '/solutions/enterprise',
              description: 'Business technology solutions',
              icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
            }
          ]
        },
        {
          title: 'Technologies',
          items: [
            {
              title: 'AI & Machine Learning',
              href: '/solutions/ai-ml',
              description: 'ML platforms and tools',
              icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
            },
            {
              title: 'Cloud Computing',
              href: '/solutions/cloud',
              description: 'Cloud infrastructure solutions',
              icon: 'M3 15a4 4 0 004 4v9a5 5 0 005 5h1a5 5 0 005-5v-9a4 4 0 00-4-4H3z'
            },
            {
              title: 'Cybersecurity',
              href: '/solutions/security',
              description: 'Security and protection solutions',
              icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z'
            }
          ]
        }
      ],
      featured: [
        {
          title: 'Enterprise Solutions',
          description: 'Comprehensive technology solutions for modern businesses.',
          image: 'https://images.unsplash.com/photo-1556761175-b4abe3c4b97f?w=400',
          href: '/solutions/enterprise',
          badge: 'Featured'
        }
      ]
    },
    {
      title: 'Resources',
      isActive: isActive('/resources'),
      sections: [
        {
          title: 'Learn',
          items: [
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
              title: 'Tutorials',
              href: '/resources/tutorials',
              description: 'Step-by-step guides',
              icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 19 7.5 19s3.332-.523 4.5-1.747V6.253z'
            }
          ]
        },
        {
          title: 'Support',
          items: [
            {
              title: 'Case Studies',
              href: '/resources/case-studies',
              description: 'Success stories and case studies',
              icon: 'M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
            },
            {
              title: 'Support Center',
              href: '/resources/support',
              description: 'Help and support center',
              icon: 'M18.364 5.636l-3.536 3.536M21 12h-8m-1 4h8m-9 4H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z'
            },
            {
              title: 'Community',
              href: '/resources/community',
              description: 'Join our developer community',
              icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
            }
          ]
        }
      ],
      featured: [
        {
          title: 'Developer Portal',
          description: 'Access comprehensive resources and tools for developers.',
          image: 'https://images.unsplash.com/photo-1516321318423-f06f85e404f3?w=400',
          href: '/resources/developers',
          badge: 'New'
        }
      ]
    },
    {
      title: 'Company',
      isActive: isActive('/company'),
      sections: [
        {
          title: 'About',
          items: [
            {
              title: 'About Us',
              href: '/company/about',
              description: 'Our story and mission',
              icon: 'M13 16h-1v-4h-1m1-4h1a2 2 0 012 2v4a2 2 0 01-2 2h-1m-6 4h1a2 2 0 002-2v-4a2 2 0 00-2-2h-1m-6 4h1'
            },
            {
              title: 'Leadership',
              href: '/company/leadership',
              description: 'Meet our leadership team',
              icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
            },
            {
              title: 'Press',
              href: '/company/press',
              description: 'News and press releases',
              icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v10A2 2 0 01-2 2z'
            }
          ]
        },
        {
          title: 'Careers',
          items: [
            {
              title: 'Open Positions',
              href: '/company/careers',
              description: 'Join our team',
              icon: 'M21 13.255A1 1 0 0020.945 12.25l-4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586 1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
            },
            {
              title: 'Culture',
              href: '/company/culture',
              description: 'Life at TRAE',
              icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
            }
          ]
        }
      ],
      featured: [
        {
          title: 'Join Our Team',
          description: 'Build the future of technology with us.',
          image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400',
          href: '/company/careers',
          badge: 'Hiring'
        }
      ]
    }
  ];

  return (
    <div className="hidden md:flex items-center space-x-1">
      {menuItems.map((menu, index) => (
        <MegaMenu
          key={index}
          title={menu.title}
          sections={menu.sections}
          featured={menu.featured}
          isActive={menu.isActive}
        />
      ))}
    </div>
  );
}
