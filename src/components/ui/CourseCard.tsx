import Link from 'next/link';
import Image from 'next/image';
import { Clock, BookOpen, Star, Users } from 'lucide-react';
import { Course } from '@/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
}

const levelColors: Record<string, string> = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-blue-100 text-blue-700',
  Advanced: 'bg-purple-100 text-purple-700',
};

export default function CourseCard({ course }: CourseCardProps) {
  const discount = calculateDiscount(course.originalPrice, course.price);

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
      <div className="relative">
        <Image
          src={course.image}
          alt={course.title}
          width={600}
          height={400}
          className="w-full h-44 object-cover"
        />
        <span className="absolute top-3 left-3 bg-[#F59E0B] text-white text-xs font-semibold px-2 py-1 rounded-md">
          {course.category}
        </span>
        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-md">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-[#0F172A] text-sm leading-snug mb-2 line-clamp-2">
          {course.title}
        </h3>

        <p className="text-xs text-[#64748B] mb-3">by {course.instructor.name}</p>

        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          <span className="text-xs font-semibold text-[#0F172A]">{course.rating}</span>
          <span className="text-xs text-[#64748B]">({course.reviewCount})</span>
          <span className="ml-auto flex items-center gap-1 text-xs text-[#64748B]">
            <Users className="w-3 h-3" />
            {course.studentsEnrolled.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#64748B] mb-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" /> {course.modules} modules
          </span>
          <span className={`ml-auto px-2 py-0.5 rounded-full text-xs font-medium ${levelColors[course.level]}`}>
            {course.level}
          </span>
        </div>

        <div className="mt-auto pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
          <div>
            <span className="font-bold text-[#0F172A] text-base">{formatPrice(course.price)}</span>
            {course.originalPrice > course.price && (
              <span className="text-xs text-[#64748B] line-through ml-2">{formatPrice(course.originalPrice)}</span>
            )}
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="px-3 py-1.5 bg-[#F59E0B] text-white text-xs font-semibold rounded-lg hover:bg-[#D97706] transition-colors"
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </div>
  );
}
