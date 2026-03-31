import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
}

export default function PageHeader({ title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-[#0A1628] to-[#1E3A8A] text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {breadcrumbs && (
          <nav className="flex items-center gap-1 text-sm text-[#94A3B8] mb-4" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="w-3 h-3" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#F59E0B] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>
        {description && (
          <p className="text-[#94A3B8] text-lg max-w-2xl">{description}</p>
        )}
      </div>
    </div>
  );
}
