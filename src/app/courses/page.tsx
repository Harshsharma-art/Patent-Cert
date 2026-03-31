'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CourseCard from '@/components/ui/CourseCard';
import { courses } from '@/lib/data/courses';

const categories = ['All', 'Exam Prep', 'Drafting', 'Prosecution', 'Patent Law', 'Research', 'Filing'];
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All');

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'All' || c.category === activeCategory;
    const matchLevel = activeLevel === 'All' || c.level === activeLevel;
    return matchSearch && matchCategory && matchLevel;
  });

  return (
    <>
      <PageHeader
        title="All Courses"
        description="Expert-led courses for Patent Agent Examination preparation and professional development."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Courses' }]}
      />

      <section className="py-12 px-4 bg-[#F8FAFC] min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Search + Filters */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 mb-8 flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                type="text"
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <SlidersHorizontal className="w-4 h-4 text-[#64748B]" />
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    activeLevel === level
                      ? 'bg-[#0A1628] text-white'
                      : 'bg-[#F8FAFC] text-[#64748B] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#F59E0B] text-white'
                    : 'bg-white text-[#64748B] border border-[#E2E8F0] hover:border-[#F59E0B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm text-[#64748B] mb-6">
            Showing {filtered.length} of {courses.length} courses
          </p>

          {/* Course grid */}
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-[#64748B] text-lg">No courses found matching your criteria.</p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('All'); setActiveLevel('All'); }}
                className="mt-4 text-[#1E3A8A] font-semibold hover:text-[#F59E0B] transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
