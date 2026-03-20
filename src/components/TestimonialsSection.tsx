'use client';

import { useState, useEffect, useRef } from 'react';

interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

interface Stat {
  id: string;
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

interface CompanyLogo {
  id: string;
  name: string;
  logo: string;
  width?: string;
  height?: string;
}

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [animatedStats, setAnimatedStats] = useState<{ [key: string]: number }>({});
  const statsRef = useRef<{ [key: string]: boolean }>({});

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      position: 'CTO',
      company: 'TechCorp Industries',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=150&h=150&fit=crop&crop=face',
      quote: 'TRAE\'s AI solutions transformed our data processing capabilities. We\'ve seen a 300% improvement in efficiency and our team can now focus on innovation rather than maintenance.',
      rating: 5
    },
    {
      id: '2',
      name: 'Michael Rodriguez',
      position: 'VP of Engineering',
      company: 'Global Systems Inc',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      quote: 'The cloud infrastructure provided by TRAE is unmatched. 99.9% uptime, seamless scaling, and incredible support. It\'s the backbone of our entire operation.',
      rating: 5
    },
    {
      id: '3',
      name: 'Emily Johnson',
      position: 'CEO',
      company: 'StartupHub',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      quote: 'As a startup, we needed a partner who could grow with us. TRAE\'s solutions scaled from 10 users to 10,000 without missing a beat. Absolutely game-changing.',
      rating: 5
    }
  ];

  const stats: Stat[] = [
    {
      id: '1',
      value: '500',
      label: 'Enterprise Clients',
      prefix: '+'
    },
    {
      id: '2',
      value: '99.9',
      label: 'Uptime SLA',
      suffix: '%'
    },
    {
      id: '3',
      value: '24',
      label: 'Support Availability',
      suffix: '/7'
    },
    {
      id: '4',
      value: '10',
      label: 'Years Experience',
      prefix: '+'
    }
  ];

  const companyLogos: CompanyLogo[] = [
    {
      id: '1',
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=80&fit=crop',
      width: 'w-32',
      height: 'h-8'
    },
    {
      id: '2',
      name: 'Global Systems',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f03d71?w=200&h=80&fit=crop',
      width: 'w-36',
      height: 'h-10'
    },
    {
      id: '3',
      name: 'StartupHub',
      logo: 'https://images.unsplash.com/photo-1653379219965-8f4d71cf28a0?w=200&h=80&fit=crop',
      width: 'w-28',
      height: 'h-12'
    },
    {
      id: '4',
      name: 'DataFlow',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=80&fit=crop',
      width: 'w-32',
      height: 'h-8'
    },
    {
      id: '5',
      name: 'CloudNet',
      logo: 'https://images.unsplash.com/photo-1557804506-669a6792ba98?w=200&h=80&fit=crop',
      width: 'w-36',
      height: 'h-10'
    },
    {
      id: '6',
      name: 'SecureTech',
      logo: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee5?w=200&h=80&fit=crop',
      width: 'w-28',
      height: 'h-12'
    }
  ];

  // Animate stats when they come into view
  useEffect(() => {
    const animateValue = (id: string, end: number) => {
      if (statsRef.current[id]) return;
      
      statsRef.current[id] = true;
      const duration = 2000;
      const start = 0;
      const increment = end / (duration / 16);
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          current = end;
          clearInterval(timer);
        }
        setAnimatedStats(prev => ({ ...prev, [id]: Math.floor(current) }));
      }, 16);
    };

    // Start animations when component mounts
    setTimeout(() => {
      stats.forEach(stat => {
        const numValue = parseFloat(stat.value);
        if (!isNaN(numValue)) {
          animateValue(stat.id, numValue);
        }
      });
    }, 500);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.915c.969 0 1.371.307 1.95.694l1.518-4.674z"
        />
      </svg>
    ));
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stats Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full mb-6">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-green-900">Trusted by Industry Leaders</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              <span className="block">Numbers That</span>
              <span className="block bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Speak for Themselves
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our track record of excellence and reliability is demonstrated through metrics that matter to enterprise clients worldwide.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  <span className="text-green-600">{stat.prefix || ''}</span>
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {animatedStats[stat.id] || '0'}
                  </span>
                  <span className="text-green-600">{stat.suffix || ''}</span>
                </div>
                <div className="text-sm font-medium text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-50 border border-purple-200 rounded-full mb-6">
              <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-sm font-medium text-purple-900">Client Success Stories</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              <span className="block">What Our</span>
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Clients Say
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it. Hear directly from the leaders who have transformed their businesses with TRAE.
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
                      <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
                        
                        {/* Avatar */}
                        <div className="flex-shrink-0">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl object-cover"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center lg:text-left">
                          {/* Quote */}
                          <blockquote className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 italic">
                            "{testimonial.quote}"
                          </blockquote>

                          {/* Rating */}
                          <div className="flex justify-center lg:justify-start mb-4">
                            {renderStars(testimonial.rating)}
                          </div>

                          {/* Author Info */}
                          <div>
                            <div className="font-semibold text-gray-900 text-lg">{testimonial.name}</div>
                            <div className="text-gray-600">{testimonial.position}</div>
                            <div className="text-sm text-gray-500">{testimonial.company}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial
                      ? 'bg-purple-600 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Company Logos Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Trusted by Leading Companies
            </h3>
            <p className="text-gray-600">
              Join hundreds of businesses that rely on TRAE for their critical infrastructure
            </p>
          </div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {companyLogos.map((logo, index) => (
              <div
                key={logo.id}
                className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={logo.logo}
                  alt={logo.name}
                  className={`${logo.width || 'w-32'} ${logo.height || 'h-8'} object-contain filter grayscale hover:grayscale-0 transition-all duration-300`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add custom animation for fade-in */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
