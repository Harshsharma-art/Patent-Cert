'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Award, Users } from 'lucide-react';

const offerings = [
  {
    icon: BookOpen,
    title: 'Patent Agent Exam Preparation',
    description: 'Structured courses aligned with the CGPDTM Patent Agent Examination syllabus. Includes mock tests, practice questions, and expert guidance.',
    href: '/courses',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Award,
    title: 'Professional Certifications',
    description: 'Industry-recognised certifications in patent drafting, prosecution, and IP law. Boost your career with credentials that employers trust.',
    href: '/certifications',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Users,
    title: 'Expert Mentorship',
    description: 'One-on-one mentorship from registered Patent Agents and IP attorneys with decades of real-world experience in Indian patent practice.',
    href: '/about',
    color: 'bg-green-50 text-green-600',
  },
];

export default function WhatWeOffer() {
  return (
    <section className="py-20 px-4 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-[#64748B] max-w-2xl mx-auto">
            From exam preparation to professional certifications, we provide comprehensive resources for your patent career journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {offerings.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-[#E2E8F0] hover:shadow-lg transition-shadow"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${item.color}`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed mb-6">{item.description}</p>
              <Link
                href={item.href}
                className="text-sm font-semibold text-[#1E3A8A] hover:text-[#F59E0B] transition-colors"
              >
                Learn More →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
