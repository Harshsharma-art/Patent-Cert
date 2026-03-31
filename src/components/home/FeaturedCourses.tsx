import Link from 'next/link';
import CourseCard from '@/components/ui/CourseCard';
import { courses } from '@/lib/data/courses';

export default function FeaturedCourses() {
  const featured = courses.slice(0, 4);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Featured Courses</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2">
              Start Learning Today
            </h2>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-[#1E3A8A] hover:text-[#F59E0B] transition-colors whitespace-nowrap"
          >
            View All Courses →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/courses"
            className="inline-block px-8 py-3 bg-[#0A1628] text-white font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors"
          >
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
