import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { blogPosts } from '@/lib/data/blog';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="pt-16">
      <div className="bg-gradient-to-r from-[#0A1628] to-[#1E3A8A] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-[#F59E0B] transition-colors mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <span className="inline-block bg-[#F59E0B] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-[#94A3B8] text-sm">
            <Image src={post.authorAvatar} alt={post.author} width={32} height={32} className="rounded-full" style={{ width: 32, height: 32 }} />
            <span>{post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <Image
          src={post.image}
          alt={post.title}
          width={800}
          height={400}
          className="w-full rounded-2xl mb-10 shadow-lg"
        />

        {/* Article content placeholder */}
        <div className="prose max-w-none">
          <p className="text-[#64748B] text-lg leading-relaxed mb-6">{post.excerpt}</p>
          <p className="text-[#64748B] leading-relaxed mb-6">
            The Patent Agent Examination is one of the most important milestones for anyone looking to build a career in intellectual property law in India. Conducted by the Controller General of Patents, Designs and Trade Marks (CGPDTM), this examination tests candidates on their knowledge of Indian patent law, patent drafting, and prosecution procedures.
          </p>
          <p className="text-[#64748B] leading-relaxed mb-6">
            In this comprehensive guide, we will walk you through everything you need to know to prepare effectively for the examination, including the syllabus, exam pattern, recommended study materials, and proven strategies from our expert instructors who have helped hundreds of candidates clear the exam.
          </p>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Understanding the Exam Pattern</h2>
          <p className="text-[#64748B] leading-relaxed mb-6">
            The Patent Agent Examination consists of two papers. Paper I covers the Patents Act 1970 and Patent Rules 2003, while Paper II focuses on patent drafting and prosecution. Both papers are of 100 marks each, and candidates must score a minimum of 50% in each paper to pass.
          </p>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Key Topics to Focus On</h2>
          <p className="text-[#64748B] leading-relaxed">
            Based on previous years&apos; examination patterns, the most important topics include patentability criteria, patent application procedures, examination and grant of patents, post-grant procedures, and patent drafting techniques. Our courses cover all these topics in depth with practical examples and mock tests.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-[#E2E8F0]">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-[#F8FAFC] text-[#64748B] text-xs rounded-full border border-[#E2E8F0]">
              #{tag}
            </span>
          ))}
        </div>

        {/* Related posts */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-[#0F172A] mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group">
                <Image src={p.image} alt={p.title} width={400} height={250} className="w-full h-40 object-cover rounded-xl mb-3" />
                <span className="text-xs text-[#F59E0B] font-semibold">{p.category}</span>
                <h3 className="font-semibold text-[#0F172A] text-sm mt-1 group-hover:text-[#1E3A8A] transition-colors line-clamp-2">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
