import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, BookOpen, Users, Globe, RefreshCw, CheckCircle, ChevronDown, Award, Shield } from 'lucide-react';
import { courses } from '@/lib/data/courses';
import { formatPrice } from '@/lib/utils';
import CourseCard from '@/components/ui/CourseCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const related = courses.filter((c) => c.id !== course.id && c.category === course.category).slice(0, 3);

  return (
    <div className="pt-16">
      {/* Sticky top bar */}
      <div className="hidden lg:flex sticky top-16 z-40 bg-[#0A1628] text-white px-6 py-3 items-center justify-between shadow-lg">
        <p className="font-semibold text-sm truncate max-w-xl">{course.title}</p>
        <div className="flex items-center gap-4">
          <span className="text-[#F59E0B] font-bold">{formatPrice(course.price)}</span>
          <Link href="/register" className="px-4 py-2 bg-[#F59E0B] text-white text-sm font-semibold rounded-lg hover:bg-[#D97706] transition-colors">
            Enroll Now
          </Link>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#0A1628] to-[#1E3A8A] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-[#94A3B8] mb-6">
            <Link href="/" className="hover:text-[#F59E0B]">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-[#F59E0B]">Courses</Link>
            <span>/</span>
            <span className="text-white">{course.title}</span>
          </nav>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <span className="inline-block bg-[#F59E0B] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                {course.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-[#94A3B8] mb-6">{course.shortDescription}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-[#94A3B8]">({course.reviewCount} reviews)</span>
                </span>
                <span className="flex items-center gap-1 text-[#94A3B8]">
                  <Users className="w-4 h-4" /> {course.studentsEnrolled.toLocaleString('en-IN')} students
                </span>
                <span className="flex items-center gap-1 text-[#94A3B8]">
                  <RefreshCw className="w-4 h-4" /> Updated {course.lastUpdated}
                </span>
                <span className="flex items-center gap-1 text-[#94A3B8]">
                  <Globe className="w-4 h-4" /> {course.language}
                </span>
              </div>
              <p className="text-[#94A3B8] text-sm mt-3">Instructor: <span className="text-white font-medium">{course.instructor.name}</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* What you'll learn */}
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0]">
              <h2 className="text-xl font-bold text-[#0F172A] mb-4">What You Will Learn</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {course.whatYouLearn.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#0F172A]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div>
              <h2 className="text-xl font-bold text-[#0F172A] mb-4">Requirements</h2>
              <ul className="space-y-2">
                {course.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2 text-sm text-[#64748B]">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* Curriculum */}
            <div>
              <h2 className="text-xl font-bold text-[#0F172A] mb-4">Course Curriculum</h2>
              <div className="space-y-3">
                {course.curriculum.map((module) => (
                  <details key={module.id} className="border border-[#E2E8F0] rounded-xl overflow-hidden group">
                    <summary className="flex items-center justify-between px-5 py-4 bg-[#F8FAFC] cursor-pointer list-none">
                      <span className="font-semibold text-[#0F172A] text-sm">{module.title}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#64748B]">{module.lessons.length} lessons</span>
                        <ChevronDown className="w-4 h-4 text-[#64748B] group-open:rotate-180 transition-transform" />
                      </div>
                    </summary>
                    <div className="divide-y divide-[#E2E8F0]">
                      {module.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center justify-between px-5 py-3">
                          <span className="text-sm text-[#0F172A]">{lesson.title}</span>
                          <span className="text-xs text-[#64748B]">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div>
              <h2 className="text-xl font-bold text-[#0F172A] mb-4">Your Instructor</h2>
              <div className="flex items-start gap-4 bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0]">
                <Image
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  width={80}
                  height={80}
                  className="rounded-full shrink-0"
                  style={{ width: 80, height: 80 }}
                />
                <div>
                  <h3 className="font-bold text-[#0F172A]">{course.instructor.name}</h3>
                  <p className="text-sm text-[#64748B] mb-3">{course.instructor.designation}</p>
                  <p className="text-sm text-[#64748B] leading-relaxed">{course.instructor.bio}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white rounded-2xl border border-[#E2E8F0] shadow-lg overflow-hidden">
              <Image
                src={course.image}
                alt={course.title}
                width={600}
                height={400}
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-bold text-[#0F172A]">{formatPrice(course.price)}</span>
                  <span className="text-[#64748B] line-through">{formatPrice(course.originalPrice)}</span>
                </div>
                <Link
                  href="/register"
                  className="block w-full py-3 bg-[#F59E0B] text-white font-semibold rounded-xl text-center hover:bg-[#D97706] transition-colors mb-3"
                >
                  Enroll Now
                </Link>
                <button className="block w-full py-3 border-2 border-[#0A1628] text-[#0A1628] font-semibold rounded-xl text-center hover:bg-[#0A1628] hover:text-white transition-colors mb-6">
                  Add to Wishlist
                </button>

                <div className="space-y-3 text-sm border-t border-[#E2E8F0] pt-4">
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <Clock className="w-4 h-4 text-[#F59E0B]" />
                    <span>{course.duration} of video content</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <BookOpen className="w-4 h-4 text-[#F59E0B]" />
                    <span>{course.modules} modules</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <Award className="w-4 h-4 text-[#F59E0B]" />
                    <span>Certificate on completion</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <RefreshCw className="w-4 h-4 text-[#F59E0B]" />
                    <span>Lifetime access</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <Globe className="w-4 h-4 text-[#F59E0B]" />
                    <span>{course.language}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 bg-[#F0FDF4] rounded-xl p-3">
                  <Shield className="w-5 h-5 text-[#10B981] shrink-0" />
                  <span className="text-xs text-[#10B981] font-medium">30-Day Money Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related courses */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6">Related Courses</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
