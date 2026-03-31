import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock } from 'lucide-react';
import { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
      <Image
        src={post.image}
        alt={post.title}
        width={600}
        height={400}
        className="w-full h-44 object-cover"
      />
      <div className="p-5 flex flex-col flex-1">
        <span className="inline-block bg-[#EFF6FF] text-[#1E3A8A] text-xs font-semibold px-2 py-1 rounded-md mb-3 w-fit">
          {post.category}
        </span>
        <h3 className="font-semibold text-[#0F172A] leading-snug mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-[#64748B] line-clamp-2 mb-4 flex-1">{post.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-[#64748B] pt-3 border-t border-[#E2E8F0]">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {post.readTime}
          </span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-3 text-sm font-semibold text-[#1E3A8A] hover:text-[#F59E0B] transition-colors"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}
