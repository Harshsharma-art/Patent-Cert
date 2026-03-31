import Link from 'next/link';
import FAQAccordion from '@/components/ui/FAQAccordion';
import { faqs } from '@/lib/data/faqs';

export default function FAQPreview() {
  const preview = faqs.filter((f) => f.category === 'General').slice(0, 5);

  return (
    <section className="py-20 px-4 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#64748B]">
            Quick answers to common questions about patent education and our platform.
          </p>
        </div>
        <FAQAccordion faqs={preview} />
        <div className="text-center mt-8">
          <Link
            href="/faq"
            className="inline-block px-6 py-3 border-2 border-[#0A1628] text-[#0A1628] font-semibold rounded-xl hover:bg-[#0A1628] hover:text-white transition-colors"
          >
            View All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
