'use client';

import { motion } from 'framer-motion';
import { BookOpen, CheckSquare, ClipboardList, FileText, Award } from 'lucide-react';

const steps = [
  { icon: BookOpen, step: '01', title: 'Enroll in Course', desc: 'Choose the right course for your goals and enroll.' },
  { icon: ClipboardList, step: '02', title: 'Complete Modules', desc: 'Work through structured video lessons and materials.' },
  { icon: CheckSquare, step: '03', title: 'Clear Mock Tests', desc: 'Practice with real exam-pattern mock tests.' },
  { icon: FileText, step: '04', title: 'Appear for Exam', desc: 'Sit for the CGPDTM Patent Agent Examination.' },
  { icon: Award, step: '05', title: 'Get Certified', desc: 'Receive your certification and start your career.' },
];

export default function CertificationPath() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Your Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2 mb-4">
            Your Path to Certification
          </h2>
          <p className="text-[#64748B] max-w-2xl mx-auto">
            Follow our proven 5-step process to become a certified Patent Agent in India.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-[#E2E8F0]" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="relative z-10 w-24 h-24 bg-[#0A1628] rounded-2xl flex flex-col items-center justify-center mb-4 shadow-lg">
                  <step.icon className="w-8 h-8 text-[#F59E0B] mb-1" />
                  <span className="text-xs text-[#94A3B8]">Step {step.step}</span>
                </div>
                <h3 className="font-bold text-[#0F172A] mb-2">{step.title}</h3>
                <p className="text-sm text-[#64748B]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
