import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import WhatWeOffer from '@/components/home/WhatWeOffer';
import FeaturedCourses from '@/components/home/FeaturedCourses';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import CertificationPath from '@/components/home/CertificationPath';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import StatsCounter from '@/components/ui/StatsCounter';
import BlogPreview from '@/components/home/BlogPreview';
import FAQPreview from '@/components/home/FAQPreview';
import CTABanner from '@/components/ui/CTABanner';

export const metadata: Metadata = {
  title: 'PatentCert India — Become a Certified Patent Agent',
  description: 'Comprehensive courses and certifications for Patent Agent Examination preparation. Trusted by 500+ professionals across India.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhatWeOffer />
      <FeaturedCourses />
      <WhyChooseUs />
      <CertificationPath />
      <TestimonialsSection />
      <StatsCounter />
      <BlogPreview />
      <FAQPreview />
      <CTABanner />
    </>
  );
}
