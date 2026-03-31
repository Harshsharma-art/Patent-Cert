import Link from 'next/link';
import Image from 'next/image';
import { Award, Clock, CheckCircle } from 'lucide-react';
import { Certification } from '@/types';
import { formatPrice } from '@/lib/utils';

interface CertificationCardProps {
  cert: Certification;
}

export default function CertificationCard({ cert }: CertificationCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
      <div className="relative">
        <Image
          src={cert.image}
          alt={cert.name}
          width={400}
          height={300}
          className="w-full h-44 object-cover"
        />
        <div className="absolute top-3 left-3 bg-[#F59E0B] text-white text-xs font-bold px-2 py-1 rounded-md">
          {cert.shortName}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start gap-2 mb-2">
          <Award className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <h3 className="font-semibold text-[#0F172A] text-sm leading-snug">{cert.name}</h3>
        </div>
        <p className="text-xs text-[#64748B] mb-1">Issued by: {cert.issuedBy}</p>
        <div className="flex items-center gap-1 text-xs text-[#64748B] mb-3">
          <Clock className="w-3 h-3" />
          <span>Valid for {cert.validity}</span>
        </div>
        <p className="text-xs text-[#64748B] mb-3 line-clamp-2">{cert.description}</p>
        <div className="mb-4">
          <p className="text-xs font-semibold text-[#0F172A] mb-2">Skills Covered:</p>
          <div className="flex flex-wrap gap-1">
            {cert.skillsCovered.slice(0, 3).map((skill) => (
              <span key={skill} className="flex items-center gap-1 text-xs bg-[#EFF6FF] text-[#1E3A8A] px-2 py-0.5 rounded-full">
                <CheckCircle className="w-2.5 h-2.5" /> {skill}
              </span>
            ))}
            {cert.skillsCovered.length > 3 && (
              <span className="text-xs text-[#64748B]">+{cert.skillsCovered.length - 3} more</span>
            )}
          </div>
        </div>
        <div className="mt-auto pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
          <span className="font-bold text-[#0F172A]">{formatPrice(cert.price)}</span>
          <Link
            href={`/certifications`}
            className="px-4 py-1.5 bg-[#0A1628] text-white text-xs font-semibold rounded-lg hover:bg-[#1E3A8A] transition-colors"
          >
            Get Certified
          </Link>
        </div>
      </div>
    </div>
  );
}
