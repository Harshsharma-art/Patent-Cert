import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, Award, Clock, Users } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CertificationCard from '@/components/ui/CertificationCard';
import CTABanner from '@/components/ui/CTABanner';
import FAQAccordion from '@/components/ui/FAQAccordion';
import { certifications } from '@/lib/data/certifications';
import { faqs } from '@/lib/data/faqs';

export const metadata: Metadata = {
  title: 'Patent Certifications',
  description: 'Industry-recognised patent certifications for professionals. Earn credentials in patent drafting, prosecution, and IP law.',
};

const steps = [
  { icon: Award, title: 'Choose Certification', desc: 'Select the certification that matches your career goals.' },
  { icon: CheckCircle, title: 'Complete Training', desc: 'Finish the required course modules and assignments.' },
  { icon: Users, title: 'Pass Assessment', desc: 'Clear the final assessment with 70%+ score.' },
  { icon: Clock, title: 'Get Certified', desc: 'Download and share your certificate instantly.' },
];

export default function CertificationsPage() {
  const certFaqs = faqs.filter((f) => f.category === 'Certification');

  return (
    <>
      <PageHeader
        title="Industry-Recognised Patent Certifications"
        description="Earn professional credentials that validate your expertise in patent law, drafting, and prosecution."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Certifications' }]}
      />

      {/* Intro */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#64748B] text-lg leading-relaxed">
            Our certifications are aligned with DPIIT guidelines and recognised by leading IP law firms and corporations across India.
            Whether you are preparing for the Patent Agent Examination or looking to advance your IP career,
            our certifications provide the credentials employers trust.
          </p>
        </div>
      </section>

      {/* Certification cards */}
      <section className="py-12 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">How Certification Works</h2>
            <p className="text-[#64748B]">A simple 4-step process to earn your professional certification.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="w-16 h-16 bg-[#0A1628] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-[#F59E0B]" />
                </div>
                <div className="text-xs font-bold text-[#F59E0B] mb-1">STEP {i + 1}</div>
                <h3 className="font-bold text-[#0F172A] mb-2">{step.title}</h3>
                <p className="text-sm text-[#64748B]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate preview */}
      <section className="py-16 px-4 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Sample Certificate</h2>
          <p className="text-[#64748B] mb-8">Professional certificates with unique verification codes.</p>
          <div className="relative inline-block">
            <Image
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=560&fit=crop"
              alt="Sample certificate"
              width={800}
              height={560}
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-8 text-center">Certification FAQs</h2>
          <FAQAccordion faqs={certFaqs} />
        </div>
      </section>

      <CTABanner
        title="Ready to Earn Your Certification?"
        subtitle="Join hundreds of professionals who have advanced their careers with our certifications."
        primaryLabel="Get Certified Now"
        primaryHref="/courses"
        secondaryLabel="View Courses"
        secondaryHref="/courses"
      />
    </>
  );
}
