import Link from 'next/link';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  title = 'Ready to Start Your Patent Journey?',
  subtitle = 'Join 500+ professionals who have advanced their careers with our expert-led courses.',
  primaryLabel = 'Enroll Now',
  primaryHref = '/courses',
  secondaryLabel = 'View Certifications',
  secondaryHref = '/certifications',
}: CTABannerProps) {
  return (
    <section className="bg-[#F59E0B] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A1628] mb-4">{title}</h2>
        <p className="text-[#0A1628]/80 text-lg mb-8">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={primaryHref}
            className="px-8 py-3 bg-[#0A1628] text-white font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && (
            <Link
              href={secondaryHref}
              className="px-8 py-3 border-2 border-[#0A1628] text-[#0A1628] font-semibold rounded-xl hover:bg-[#0A1628] hover:text-white transition-colors"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
