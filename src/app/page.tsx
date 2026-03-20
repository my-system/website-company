import HeroSection from '@/components/HeroSection';
import FeaturedSection from '@/components/FeaturedSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FinalCTASection from '@/components/FinalCTASection';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Solutions Section */}
      <FeaturedSection />

      {/* Testimonials & Stats Section */}
      <TestimonialsSection />

      {/* Final CTA Section */}
      <FinalCTASection />
    </div>
  );
}
