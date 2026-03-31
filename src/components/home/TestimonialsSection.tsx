import TestimonialCard from '@/components/ui/TestimonialCard';
import { testimonials } from '@/lib/data/testimonials';

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2 mb-4">
            What Our Students Say
          </h2>
          <p className="text-[#64748B] max-w-2xl mx-auto">
            Hear from professionals who have transformed their careers with our courses.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
