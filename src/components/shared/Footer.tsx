import Link from 'next/link';
import { Scale, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#F59E0B] rounded-lg flex items-center justify-center">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">
                Patent<span className="text-[#F59E0B]">Cert</span>
              </span>
            </Link>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">
              India&apos;s leading platform for Patent Agent Examination preparation, professional certifications, and IP training.
            </p>
            <div className="flex gap-3">
              {['FB', 'TW', 'IN', 'YT'].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="w-8 h-8 bg-[#1E3A8A] rounded-lg flex items-center justify-center hover:bg-[#F59E0B] transition-colors text-white text-xs font-bold"
                  aria-label={`${label} social link`}
                >
                  {label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-[#F59E0B] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/courses', label: 'Courses' },
                { href: '/certifications', label: 'Certifications' },
                { href: '/blog', label: 'Blog & Resources' },
                { href: '/faq', label: 'FAQ' },
                { href: '/about', label: 'About Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#94A3B8] text-sm hover:text-[#F59E0B] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses & Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-[#F59E0B] mb-4">Patent Services</h3>
            <ul className="space-y-2">
              {[
                { href: '/patent-services', label: 'Patent Filing' },
                { href: '/patent-services', label: 'Patent Search' },
                { href: '/patent-services', label: 'Patent Drafting' },
                { href: '/patent-services', label: 'Objection Reply' },
                { href: '/patent-services', label: 'IP Strategy' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-[#94A3B8] text-sm hover:text-[#F59E0B] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-[#F59E0B] mb-4">Contact</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-[#94A3B8] text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#F59E0B]" />
                <span>New Delhi, India — 110001</span>
              </li>
              <li className="flex items-center gap-2 text-[#94A3B8] text-sm">
                <Mail className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                <a href="mailto:info@patentcert.in" className="hover:text-[#F59E0B] transition-colors">
                  info@patentcert.in
                </a>
              </li>
              <li className="flex items-center gap-2 text-[#94A3B8] text-sm">
                <Phone className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                <a href="tel:+911234567890" className="hover:text-[#F59E0B] transition-colors">
                  +91 12345 67890
                </a>
              </li>
            </ul>
            <div>
              <p className="text-sm text-[#94A3B8] mb-2">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-lg bg-[#1E3A8A] text-white text-sm placeholder-[#64748B] border border-[#1E3A8A] focus:outline-none focus:border-[#F59E0B]"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-[#F59E0B] text-white rounded-lg text-sm hover:bg-[#D97706] transition-colors"
                >
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1E3A8A] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748B] text-sm">
            © {new Date().getFullYear()} PatentCert India. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-[#64748B] text-sm hover:text-[#F59E0B] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#64748B] text-sm hover:text-[#F59E0B] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
