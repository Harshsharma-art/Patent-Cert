import type { Metadata } from 'next';
import Image from 'next/image';
import { Target, Eye, Heart, Shield } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CTABanner from '@/components/ui/CTABanner';
import { instructors } from '@/lib/data/instructors';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about PatentCert India — our mission, team, and commitment to patent education.',
};

const values = [
  { icon: Target, title: 'Excellence', desc: 'We maintain the highest standards in course content, instruction, and student support.' },
  { icon: Eye, title: 'Transparency', desc: 'Clear pricing, honest outcomes, and straightforward communication with our students.' },
  { icon: Heart, title: 'Student First', desc: 'Every decision we make is guided by what is best for our students and their careers.' },
  { icon: Shield, title: 'Integrity', desc: 'We uphold the highest ethical standards in legal education and professional training.' },
];

const milestones = [
  { year: '2020', event: 'PatentCert India founded with a mission to democratise patent education.' },
  { year: '2021', event: 'Launched first Patent Agent Examination preparation course. 50+ students enrolled.' },
  { year: '2022', event: 'Expanded to 5 courses. Achieved 90%+ pass rate among students.' },
  { year: '2023', event: 'Introduced professional certifications. Partnered with leading IP law firms.' },
  { year: '2024', event: 'Crossed 500+ students. Launched patent services division.' },
  { year: '2025', event: 'Expanded to 10+ courses. Recognised as India\'s leading patent education platform.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About PatentCert India"
        description="Empowering the next generation of Patent Agents and IP professionals in India."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Mission */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Our Mission</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2 mb-6">
            Making Patent Education Accessible to Every Indian Professional
          </h2>
          <p className="text-[#64748B] text-lg leading-relaxed">
            We believe that quality patent education should be accessible to every engineer, scientist, and lawyer in India.
            Our mission is to provide world-class training that prepares professionals for the Patent Agent Examination
            and builds the IP ecosystem in India.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Our Story</span>
            <h2 className="text-3xl font-bold text-[#0F172A] mt-2 mb-6">From a Vision to India&apos;s Leading Patent Platform</h2>
            <p className="text-[#64748B] leading-relaxed mb-4">
              PatentCert India was founded in 2020 by a group of registered Patent Agents and IP attorneys who saw a critical gap
              in quality patent education in India. The Patent Agent Examination had a notoriously low pass rate, and most
              candidates were left to prepare on their own with outdated materials.
            </p>
            <p className="text-[#64748B] leading-relaxed mb-4">
              We set out to change that by creating structured, expert-led courses that mirror the actual examination pattern
              and provide practical knowledge that goes beyond textbooks.
            </p>
            <p className="text-[#64748B] leading-relaxed">
              Today, we are proud to have helped 500+ professionals achieve their patent career goals, with a 95% pass rate
              among our students who appear for the Patent Agent Examination.
            </p>
          </div>
          <Image
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=500&fit=crop"
            alt="PatentCert India story"
            width={600}
            height={500}
            className="rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] text-center">
                <div className="w-14 h-14 bg-[#0A1628] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-[#F59E0B]" />
                </div>
                <h3 className="font-bold text-[#0F172A] mb-2">{v.title}</h3>
                <p className="text-sm text-[#64748B]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Meet Our Expert Instructors</h2>
            <p className="text-[#64748B]">Learn from registered Patent Agents and IP attorneys with decades of experience.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {instructors.map((instructor) => (
              <div key={instructor.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-6 text-center hover:shadow-lg transition-shadow">
                <Image
                  src={instructor.avatar}
                  alt={instructor.name}
                  width={100}
                  height={100}
                  className="rounded-full mx-auto mb-4"
                  style={{ width: 100, height: 100 }}
                />
                <h3 className="font-bold text-[#0F172A] mb-1">{instructor.name}</h3>
                <p className="text-sm text-[#F59E0B] font-medium mb-3">{instructor.designation}</p>
                <p className="text-sm text-[#64748B] leading-relaxed mb-4">{instructor.bio}</p>
                <div className="flex items-center justify-center gap-4 text-xs text-[#64748B]">
                  <span>{instructor.experience} experience</span>
                  {instructor.patentsFiled && <span>{instructor.patentsFiled}+ patents</span>}
                </div>
                {instructor.linkedin && (
                  <a href={instructor.linkedin} className="inline-flex items-center gap-1 mt-4 text-[#1E3A8A] text-sm hover:text-[#F59E0B] transition-colors">
                    LinkedIn ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Our Journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#E2E8F0]" />
            <div className="space-y-8">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="w-16 h-16 bg-[#0A1628] rounded-xl flex items-center justify-center shrink-0 relative z-10">
                    <span className="text-[#F59E0B] font-bold text-sm">{m.year}</span>
                  </div>
                  <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0] flex-1 mt-2">
                    <p className="text-sm text-[#64748B]">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
