import Link from 'next/link';
import BlogCard from '@/components/ui/BlogCard';
import { blogPosts } from '@/lib/data/blog';

export default function BlogPreview() {
  const preview = blogPosts.slice(0, 3);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Resources</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-2">
              Latest from Our Blog
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-semibold text-[#1E3A8A] hover:text-[#F59E0B] transition-colors whitespace-nowrap">
            View All Posts →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {preview.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
