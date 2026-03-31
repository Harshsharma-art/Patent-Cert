import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import BlogCard from '@/components/ui/BlogCard';
import { blogPosts } from '@/lib/data/blog';

export const metadata: Metadata = {
  title: 'Blog & Resources',
  description: 'Expert articles on patent law, exam preparation, and IP career guidance.',
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHeader
        title="Blog & Resources"
        description="Expert insights on patent law, exam preparation, and IP career development."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="py-12 px-4 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          {/* Featured post */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden mb-12 grid lg:grid-cols-2 hover:shadow-lg transition-shadow">
            <Image
              src={featured.image}
              alt={featured.title}
              width={600}
              height={400}
              className="w-full h-64 lg:h-full object-cover"
            />
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-block bg-[#F59E0B] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 w-fit">
                Featured
              </span>
              <span className="inline-block bg-[#EFF6FF] text-[#1E3A8A] text-xs font-semibold px-2 py-1 rounded-md mb-3 w-fit">
                {featured.category}
              </span>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-3">{featured.title}</h2>
              <p className="text-[#64748B] mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-[#64748B] mb-6">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {featured.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {featured.readTime}</span>
              </div>
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-block px-6 py-3 bg-[#0A1628] text-white font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors w-fit"
              >
                Read Article
              </Link>
            </div>
          </div>

          {/* Category tags */}
          <div className="flex gap-2 flex-wrap mb-8">
            {['All', 'Exam Prep', 'Patent Drafting', 'Patent Law', 'Career'].map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-white text-[#64748B] border border-[#E2E8F0] hover:border-[#F59E0B] transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {rest.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
