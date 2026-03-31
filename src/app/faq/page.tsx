'use client';

import { useState } from 'react';
import { Search, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import FAQAccordion from '@/components/ui/FAQAccordion';
import { faqs } from '@/lib/data/faqs';
import Link from 'next/link';

const categories = ['All', 'General', 'Courses', 'Certification', 'Payment', 'Technical'];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = faqs.filter((f) => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory;
    const matchSearch = f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const grouped = categories.slice(1).reduce<Record<string, typeof faqs>>((acc, cat) => {
    const items = filtered.filter((f) => f.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Find answers to common questions about our courses, certifications, and patent services."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <section className="py-12 px-4 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto">
          {/* Search */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-[#E2E8F0] rounded-xl bg-white text-sm focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#0A1628] text-white'
                    : 'bg-white text-[#64748B] border border-[#E2E8F0] hover:border-[#0A1628]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ content */}
          {activeCategory === 'All' ? (
            <div className="space-y-10">
              {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat}>
                  <h2 className="text-xl font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#F59E0B] rounded-full inline-block" />
                    {cat}
                  </h2>
                  <FAQAccordion faqs={items} />
                </div>
              ))}
            </div>
          ) : (
            <FAQAccordion faqs={filtered} />
          )}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#64748B]">No questions found. Try a different search term.</p>
            </div>
          )}

          {/* Still have questions */}
          <div className="mt-16 bg-[#0A1628] rounded-2xl p-8 text-center text-white">
            <MessageCircle className="w-12 h-12 text-[#F59E0B] mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Still Have Questions?</h3>
            <p className="text-[#94A3B8] mb-6">Our team is here to help. Reach out and we will get back to you within 24 hours.</p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-[#F59E0B] text-white font-semibold rounded-xl hover:bg-[#D97706] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
