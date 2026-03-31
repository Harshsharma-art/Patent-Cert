import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 hover:shadow-lg transition-shadow duration-300">
      <Quote className="w-8 h-8 text-[#F59E0B] mb-4" />
      <p className="text-[#64748B] text-sm leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          width={48}
          height={48}
          className="rounded-full"
          style={{ width: 48, height: 48 }}
        />
        <div>
          <p className="font-semibold text-[#0F172A] text-sm">{testimonial.name}</p>
          <p className="text-xs text-[#64748B]">{testimonial.designation}</p>
        </div>
        <div className="ml-auto flex gap-0.5">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
          ))}
        </div>
      </div>
    </div>
  );
}
