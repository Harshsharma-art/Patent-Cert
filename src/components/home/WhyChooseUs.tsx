'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const reasons = [
  'DPIIT Aligned Curriculum — updated with latest exam patterns',
  'Live + Recorded Sessions — learn at your own pace',
  'Mock Examinations Included — real exam simulation',
  'Certificate on Completion — industry-recognised credentials',
  'Expert Patent Agents as Instructors — 10+ years experience',
  'Lifetime Access to Materials — revisit anytime',
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=500&fit=crop"
            alt="Expert instructors teaching patent law"
            width={600}
            height={500}
            className="rounded-2xl shadow-xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-[#F59E0B] rounded-2xl p-6 shadow-xl">
            <p className="text-3xl font-bold text-white">95%</p>
            <p className="text-white/80 text-sm">Exam Pass Rate</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2 mb-6">
            The Smart Way to Prepare for Your Patent Career
          </h2>
          <p className="text-[#64748B] mb-8 leading-relaxed">
            We combine expert instruction, practical training, and comprehensive study materials to give you the best chance of success in the Patent Agent Examination and beyond.
          </p>
          <ul className="space-y-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <span className="text-[#0F172A] text-sm">{reason}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
