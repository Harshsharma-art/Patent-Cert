import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'PatentCert India — Patent Agent Exam Preparation & Certifications',
    template: '%s | PatentCert India',
  },
  description: 'India\'s leading platform for Patent Agent Examination preparation, professional IP certifications, and patent law training. Trusted by 500+ professionals.',
  keywords: ['patent agent examination', 'patent certification India', 'CGPDTM exam', 'patent law courses', 'IP law training'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://patentcert.in',
    siteName: 'PatentCert India',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
