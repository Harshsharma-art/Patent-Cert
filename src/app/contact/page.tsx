'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { MapPin, Mail, Phone, Clock, MessageSquare, Headphones, Briefcase } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';

const contactCards = [
  { icon: MessageSquare, title: 'General Enquiry', email: 'info@patentcert.in', desc: 'Questions about our platform, courses, or certifications.' },
  { icon: Headphones, title: 'Course Support', email: 'support@patentcert.in', desc: 'Technical issues, course access, or learning support.' },
  { icon: Briefcase, title: 'Business Partnership', email: 'business@patentcert.in', desc: 'Corporate training, partnerships, and bulk enrollments.' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We are here to help. Reach out with any questions about our courses or services."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      {/* Contact cards */}
      <section className="py-12 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {contactCards.map((card) => (
            <div key={card.title} className="bg-white rounded-2xl border border-[#E2E8F0] p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#0A1628] rounded-xl flex items-center justify-center mx-auto mb-4">
                <card.icon className="w-7 h-7 text-[#F59E0B]" />
              </div>
              <h3 className="font-bold text-[#0F172A] mb-2">{card.title}</h3>
              <p className="text-sm text-[#64748B] mb-3">{card.desc}</p>
              <a href={`mailto:${card.email}`} className="text-sm text-[#1E3A8A] font-medium hover:text-[#F59E0B] transition-colors">
                {card.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6">Send Us a Message</h2>
            {submitted ? (
              <div className="bg-[#F0FDF4] border border-[#10B981] rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-xl mb-2">Message Sent!</h3>
                <p className="text-[#64748B]">We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-1">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] bg-white"
                    >
                      <option value="">Select subject</option>
                      <option>Course Enquiry</option>
                      <option>Certification Query</option>
                      <option>Patent Services</option>
                      <option>Technical Support</option>
                      <option>Business Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] mb-1">Message *</label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] resize-none"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#F59E0B] text-white font-semibold rounded-xl hover:bg-[#D97706] transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6">Get in Touch</h2>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#F8FAFC] rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A] mb-1">Office Address</p>
                  <p className="text-sm text-[#64748B]">123 IP Tower, Connaught Place<br />New Delhi — 110001, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#F8FAFC] rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A] mb-1">Email</p>
                  <a href="mailto:info@patentcert.in" className="text-sm text-[#1E3A8A] hover:text-[#F59E0B] transition-colors">info@patentcert.in</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#F8FAFC] rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A] mb-1">Phone</p>
                  <a href="tel:+911234567890" className="text-sm text-[#1E3A8A] hover:text-[#F59E0B] transition-colors">+91 12345 67890</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#F8FAFC] rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A] mb-1">Business Hours</p>
                  <p className="text-sm text-[#64748B]">Monday – Saturday: 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <div className="w-full h-64 bg-[#F8FAFC] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#64748B] mx-auto mb-2" />
                  <p className="text-[#64748B] text-sm">New Delhi, India</p>
                  <p className="text-xs text-[#94A3B8]">Map embed placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
