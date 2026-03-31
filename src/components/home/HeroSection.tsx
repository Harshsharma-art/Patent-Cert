'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, BookOpen, Award, Star } from 'lucide-react';

const trustBadges = [
  { icon: Users, label: '500+ Students' },
  { icon: BookOpen, label: '10+ Courses' },
  { icon: Award, label: 'Expert Instructors' },
  { icon: Star, label: 'Industry Recognised' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0A1628] via-[#0D1F3C] to-[#1E3A8A] flex items-center pt-16">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#F59E0B]/20 text-[#F59E0B] text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-[#F59E0B]/30">
              #1 Patent Education Platform in India
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Become a{' '}
              <span className="text-[#F59E0B]">Certified Patent Agent</span>{' '}
              in India
            </h1>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-8">
              Comprehensive courses and certifications for Patent Agent Examination preparation.
              Trusted by 500+ professionals across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/courses"
                className="px-8 py-4 bg-[#F59E0B] text-white font-semibold rounded-xl hover:bg-[#D97706] transition-colors text-center"
              >
                Explore Courses
              </Link>
              <Link
                href="/certifications"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-[#0A1628] transition-colors text-center"
              >
                View Certifications
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 bg-white/5 rounded-xl p-3 border border-white/10">
                  <Icon className="w-5 h-5 text-[#F59E0B]" />
                  <span className="text-white text-xs font-medium text-center">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-[#F59E0B]/10 rounded-3xl blur-xl" />
              <Image
                src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&h=500&fit=crop"
                alt="Patent expert studying"
                width={600}
                height={500}
                className="relative rounded-2xl shadow-2xl"
                priority
              />
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#10B981] rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Pass Rate</p>
                    <p className="font-bold text-[#0F172A]">95%</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F59E0B] rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Students</p>
                    <p className="font-bold text-[#0F172A]">500+</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
