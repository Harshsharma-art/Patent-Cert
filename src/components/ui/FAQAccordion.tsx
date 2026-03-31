'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ } from '@/types';
import { cn } from '@/lib/utils';

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <div key={faq.id} className="border border-[#E2E8F0] rounded-xl overflow-hidden">
          <button
            onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
            className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F8FAFC] transition-colors"
            aria-expanded={openId === faq.id}
          >
            <span className="font-medium text-[#0F172A] text-sm pr-4">{faq.question}</span>
            <ChevronDown
              className={cn(
                'w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200',
                openId === faq.id && 'rotate-180'
              )}
            />
          </button>
          {openId === faq.id && (
            <div className="px-5 pb-4 bg-white">
              <p className="text-sm text-[#64748B] leading-relaxed">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
