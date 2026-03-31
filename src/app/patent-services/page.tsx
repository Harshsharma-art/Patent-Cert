import type { Metadata } from 'next';
import { FileText, Search, PenTool, MessageSquare, Scale, Lightbulb, CheckCircle } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CTABanner from '@/components/ui/CTABanner';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Patent Services',
  description: 'Professional patent filing, search, drafting, and prosecution services in India.',
};

const services = [
  {
    icon: FileText,
    title: 'Patent Filing Assistance',
    description: 'End-to-end assistance with provisional and complete patent applications in India. We handle all documentation, forms, and filing procedures.',
    process: ['Initial consultation', 'Invention disclosure review', 'Specification drafting', 'Filing with IP India', 'Acknowledgement and tracking'],
  },
  {
    icon: Search,
    title: 'Patent Search Services',
    description: 'Comprehensive prior art searches using Indian and international databases to assess patentability and freedom to operate.',
    process: ['Define search scope', 'Database search (InPASS, Espacenet, USPTO)', 'Prior art analysis', 'Patentability assessment', 'Detailed search report'],
  },
  {
    icon: PenTool,
    title: 'Patent Drawing Preparation',
    description: 'Professional patent drawings and figures prepared in compliance with Indian Patent Office requirements.',
    process: ['Review invention disclosure', 'Prepare technical drawings', 'Ensure compliance with rules', 'Revisions as needed', 'Final delivery'],
  },
  {
    icon: MessageSquare,
    title: 'Patent Objection Reply',
    description: 'Expert responses to examination reports and office actions from the Indian Patent Office to advance your application.',
    process: ['Review office action', 'Analyse objections', 'Draft response strategy', 'Prepare written response', 'File with Patent Office'],
  },
  {
    icon: Scale,
    title: 'Patent Prosecution Support',
    description: 'Complete prosecution support from filing to grant, including examination hearings and appeals.',
    process: ['Application monitoring', 'Examination response', 'Hearing representation', 'Grant coordination', 'Post-grant support'],
  },
  {
    icon: Lightbulb,
    title: 'IP Strategy Consulting',
    description: 'Strategic IP advice for startups, SMEs, and research institutions to build and protect their intellectual property portfolio.',
    process: ['IP audit', 'Portfolio analysis', 'Strategy development', 'Implementation roadmap', 'Ongoing advisory'],
  },
];

const pricingPlans = [
  {
    name: 'Basic',
    price: '₹9,999',
    desc: 'For individual inventors and startups',
    features: ['Patent search report', 'Provisional application filing', 'Basic specification drafting', 'Email support', '1 revision'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Professional',
    price: '₹24,999',
    desc: 'For SMEs and research institutions',
    features: ['Complete patent filing', 'Professional drawings', 'Claims drafting', 'Office action response', 'Priority support', '3 revisions'],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'For corporations and IP portfolios',
    features: ['Portfolio management', 'Unlimited filings', 'Dedicated patent agent', 'IP strategy consulting', 'Prosecution support', 'Dedicated account manager'],
    cta: 'Contact Us',
    highlight: false,
  },
];

export default function PatentServicesPage() {
  return (
    <>
      <PageHeader
        title="Patent Services"
        description="Professional patent filing, search, and prosecution services by registered Patent Agents."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Patent Services' }]}
      />

      {/* Services grid */}
      <section className="py-20 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Our Patent Services</h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Comprehensive patent services delivered by registered Patent Agents with decades of experience in Indian IP practice.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white rounded-2xl border border-[#E2E8F0] p-6 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-[#0A1628] rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-[#F59E0B]" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">{service.title}</h3>
                <p className="text-sm text-[#64748B] mb-4 leading-relaxed">{service.description}</p>
                <div className="border-t border-[#E2E8F0] pt-4">
                  <p className="text-xs font-semibold text-[#0F172A] mb-2">Process:</p>
                  <ul className="space-y-1">
                    {service.process.map((step, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[#64748B]">
                        <CheckCircle className="w-3 h-3 text-[#10B981] shrink-0" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="mt-4 inline-block text-sm font-semibold text-[#1E3A8A] hover:text-[#F59E0B] transition-colors"
                >
                  Get a Quote →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why use our services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Why Choose Our Services?</h2>
          <p className="text-[#64748B] max-w-2xl mx-auto mb-12">
            Our team of registered Patent Agents brings expertise, efficiency, and integrity to every engagement.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Registered Patent Agents', desc: 'All work done by CGPDTM-registered Patent Agents.' },
              { title: '200+ Patents Filed', desc: 'Proven track record across technology domains.' },
              { title: 'Fast Turnaround', desc: 'Efficient processes with clear timelines.' },
              { title: 'Transparent Pricing', desc: 'No hidden fees. Clear quotes upfront.' },
            ].map((item) => (
              <div key={item.title} className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0]">
                <h3 className="font-bold text-[#0F172A] mb-2">{item.title}</h3>
                <p className="text-sm text-[#64748B]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Service Pricing</h2>
            <p className="text-[#64748B]">Transparent pricing for every stage of your patent journey.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border-2 ${
                  plan.highlight
                    ? 'bg-[#0A1628] border-[#F59E0B] text-white'
                    : 'bg-white border-[#E2E8F0] text-[#0F172A]'
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                    MOST POPULAR
                  </span>
                )}
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-[#0F172A]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.highlight ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>{plan.desc}</p>
                <div className={`text-3xl font-bold mb-6 ${plan.highlight ? 'text-[#F59E0B]' : 'text-[#0F172A]'}`}>
                  {plan.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`w-4 h-4 shrink-0 ${plan.highlight ? 'text-[#F59E0B]' : 'text-[#10B981]'}`} />
                      <span className={plan.highlight ? 'text-[#94A3B8]' : 'text-[#64748B]'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block w-full py-3 rounded-xl font-semibold text-center transition-colors ${
                    plan.highlight
                      ? 'bg-[#F59E0B] text-white hover:bg-[#D97706]'
                      : 'bg-[#0A1628] text-white hover:bg-[#1E3A8A]'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Need Patent Services?"
        subtitle="Talk to our registered Patent Agents for a free initial consultation."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="View Courses"
        secondaryHref="/courses"
      />
    </>
  );
}
