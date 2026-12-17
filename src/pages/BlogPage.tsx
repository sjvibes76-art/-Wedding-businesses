import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/weddingData';
import { PageBanner } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface BlogPageProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onOpenChecklistModal: () => void;
}

const BLOG_CATEGORIES: ('All' | BlogPost['category'])[] = [
  'All',
  'Budget & Timelines',
  'Floral & Design',
  'Planning Advice',
];

export const BlogPage: React.FC<BlogPageProps> = ({
  selectedSlug,
  onSelectSlug,
  onOpenChecklistModal,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | BlogPost['category']>('All');
  const activePost = selectedSlug ? BLOG_POSTS.find((p) => p.slug === selectedSlug) : undefined;

  if (activePost) {
    return (
      <div>
        <section className="bg-[#F8E6E3]/65 py-12 sm:py-16 px-4 sm:px-6 border-b border-[#4A2040]/10">
          <div className="max-w-4xl mx-auto space-y-4">
            <button
              type="button"
              onClick={() => onSelectSlug(null)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Wedding Journal</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A6E74]">
              <span>{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.readTime}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#4A2040] leading-tight headline-balance">
              {activePost.title}
            </h1>
            <p className="text-sm text-[#7A6E74]">By {activePost.author}</p>
          </div>
        </section>

        <article className="py-12 sm:py-16 px-4 sm:px-6 bg-[#FFFAF5]">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#4A2040]/10 shadow-sm">
              <ResilientImage
                src={activePost.coverImage}
                alt={activePost.title}
                containerClassName="w-full h-full"
                zoomOnHover={false}
              />
            </div>

            <div className="space-y-5 max-w-3xl mx-auto">
              <p className="font-serif text-2xl text-[#4A2040] leading-relaxed">
                {activePost.excerpt}
              </p>
              {activePost.content.map((para, idx) => (
                <p key={idx} className="text-base text-[#2B2329]/90 leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="rounded-2xl bg-[#F8E6E3]/55 p-6 sm:p-8 border border-[#4A2040]/10 space-y-3 mt-8">
                <h2 className="font-serif text-2xl font-medium text-[#4A2040]">
                  Key Planning Takeaways
                </h2>
                <ul className="space-y-2.5">
                  {activePost.takeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm text-[#2B2329]">
                      <Check className="w-4 h-4 text-[#C98B8B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#4A2040] text-[#FFFAF5] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                <div>
                  <h3 className="font-serif text-2xl text-[#FFFAF5]">
                    Want Our Full 12-Month US Checklist?
                  </h3>
                  <p className="text-sm text-[#FFFAF5]/80 mt-1">
                    Download our complimentary month-by-month planning timeline.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenChecklistModal}
                  className="px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium shrink-0 cursor-pointer"
                >
                  Get Free Checklist
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const posts =
    categoryFilter === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === categoryFilter);

  return (
    <div>
      <PageBanner
        scriptAccent="The Journal"
        title="Wedding Advice, Trends & Timelines"
        subtitle="Editorial guides on budgeting in USD, seasonal floral pairings, and stress-free golden hour timelines."
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#4A2040] text-[#FFFAF5]'
                    : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group rounded-2xl border border-[#4A2040]/10 bg-[#FFFAF5] overflow-hidden flex flex-col shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.title}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#7A6E74] mb-2">
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-medium text-[#4A2040] leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#7A6E74] leading-relaxed">{post.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSlug(post.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors self-start cursor-pointer"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
