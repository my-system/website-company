'use client';

import { useState } from 'react';
import Link from 'next/link';

interface SolutionCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  href: string;
  badge?: string;
  gradient: string;
}

export default function FeaturedSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const solutions: SolutionCard[] = [
    {
      id: '1',
      title: 'AI Solutions',
      description: 'Harness the power of artificial intelligence with our cutting-edge AI platforms and tools designed for enterprise scale.',
      icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-.531z',
      features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics'],
      href: '/solutions/ai-ml',
      badge: 'Popular',
      gradient: 'from-purple-600 to-pink-600'
    },
    {
      id: '2',
      title: 'Cloud Infrastructure',
      description: 'Scale seamlessly with our enterprise-grade cloud infrastructure built for reliability, security, and performance.',
      icon: 'M3 15a4 4 0 004 4v9a5 5 0 005 5h1a5 5 0 005-5v-9a4 4 0 00-4-4H3z',
      features: ['Auto-scaling', 'DDoS Protection', 'Global CDN', '99.9% Uptime'],
      href: '/solutions/cloud',
      badge: 'Enterprise',
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      id: '3',
      title: 'Data Analytics',
      description: 'Transform your data into actionable insights with our comprehensive analytics and business intelligence platform.',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      features: ['Real-time Analytics', 'Custom Dashboards', 'Data Visualization', 'API Integration'],
      href: '/solutions/analytics',
      gradient: 'from-green-600 to-teal-600'
    },
    {
      id: '4',
      title: 'Cybersecurity',
      description: 'Protect your digital assets with enterprise-grade security solutions powered by advanced threat detection.',
      icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z',
      features: ['Threat Detection', 'Encryption', 'Compliance', '24/7 Monitoring'],
      href: '/solutions/security',
      badge: 'Critical',
      gradient: 'from-red-600 to-orange-600'
    },
    {
      id: '5',
      title: 'IoT Solutions',
      description: 'Connect and manage your IoT ecosystem with our comprehensive platform for smart devices and sensors.',
      icon: 'M9 3 2a1 1 0 000 2v14a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H6a1 1 0 00-1 1zm2 2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2z',
      features: ['Device Management', 'Real-time Monitoring', 'Edge Computing', 'Smart Analytics'],
      href: '/solutions/iot',
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      id: '6',
      title: 'Blockchain',
      description: 'Leverage distributed ledger technology for transparent, secure, and decentralized applications.',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1a2 2 0 01-2 2h-1a2 2 0 01-2-2v-1m6 0V9a2 2 0 00-2-2h-1a2 2 0 00-2 2v1m0 0V8m0 0h6m-6 0h6',
      features: ['Smart Contracts', 'DeFi Solutions', 'Supply Chain', 'Digital Identity'],
      href: '/solutions/blockchain',
      badge: 'New',
      gradient: 'from-yellow-600 to-red-600'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-6">
            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-sm font-medium text-blue-900">Our Solutions</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            <span className="block">Enterprise Solutions</span>
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              For Modern Business
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From AI-powered insights to blockchain innovation, our comprehensive suite of solutions transforms how businesses operate, compete, and grow in the digital age.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={solution.id}
              className={`group relative transition-all duration-700 transform ${
                hoveredCard === solution.id ? 'scale-105 z-20' : 'scale-100 z-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredCard(solution.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card */}
              <Link href={solution.href} className="block h-full">
                <div className={`relative h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden ${
                  hoveredCard === solution.id ? 'shadow-2xl' : ''
                }`}>
                  
                  {/* Gradient Border Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Card Content */}
                  <div className="relative bg-white rounded-2xl p-8 h-full flex flex-col">
                    
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-r ${solution.gradient} rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500`}>
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={solution.icon} />
                        </svg>
                      </div>
                      
                      {solution.badge && (
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          solution.badge === 'Popular' ? 'bg-blue-100 text-blue-800' :
                          solution.badge === 'Enterprise' ? 'bg-green-100 text-green-800' :
                          solution.badge === 'Critical' ? 'bg-red-100 text-red-800' :
                          solution.badge === 'New' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {solution.badge}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-500">
                        {solution.title}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed">
                        {solution.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2">
                        {solution.features.slice(0, 3).map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                      <span className="text-sm font-medium text-gray-500">Learn more</span>
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Get started today and see how our solutions can drive your digital transformation journey.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Get Started
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white/50 hover:border-white hover:bg-white/10 transform hover:scale-105 transition-all duration-200"
                >
                  View All Solutions
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
