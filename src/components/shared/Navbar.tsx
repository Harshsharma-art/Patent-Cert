'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Scale } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/patent-services', label: 'Patent Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navBg = isHome
    ? scrolled
      ? 'bg-white shadow-md'
      : 'bg-transparent'
    : 'bg-white shadow-md';

  const textColor = isHome && !scrolled ? 'text-white' : 'text-[#0F172A]';
  const logoColor = isHome && !scrolled ? 'text-white' : 'text-[#0A1628]';

  return (
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', navBg)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#F59E0B] rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <span className={cn('font-bold text-xl', logoColor)}>
              Patent<span className="text-[#F59E0B]">Cert</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-[#F59E0B]',
                  textColor,
                  pathname === link.href && 'text-[#F59E0B]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className={cn(
                'text-sm font-medium px-4 py-2 rounded-lg border transition-colors',
                isHome && !scrolled
                  ? 'border-white text-white hover:bg-white hover:text-[#0A1628]'
                  : 'border-[#0A1628] text-[#0A1628] hover:bg-[#0A1628] hover:text-white'
              )}
            >
              Login
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-[#F59E0B] text-white hover:bg-[#D97706] transition-colors"
            >
              Enroll Free
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={cn('md:hidden p-2', textColor)}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'text-sm font-medium py-2 text-[#0F172A] hover:text-[#F59E0B] transition-colors',
                  pathname === link.href && 'text-[#F59E0B]'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium px-4 py-2 rounded-lg border border-[#0A1628] text-[#0A1628] text-center hover:bg-[#0A1628] hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium px-4 py-2 rounded-lg bg-[#F59E0B] text-white text-center hover:bg-[#D97706] transition-colors"
              >
                Enroll Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
