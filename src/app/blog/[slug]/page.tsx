import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { getBlogs } from "@/lib/db";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blogData = await getBlogs();
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Find related articles (same category or others, excluding current)
  const relatedPosts = blogData
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Back Button */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs font-bold text-muted hover:text-primary uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* Hero Banner Grid */}
      <article className="space-y-8">
        <div className="space-y-4">
          <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {post.title}
          </h1>
        </div>

        {/* Post Metadata */}
        <div className="flex flex-wrap gap-6 items-center text-xs text-muted border-y border-border py-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-[10px]">
              BB
            </div>
            <div>
              <span className="block font-bold text-foreground">{post.author.name}</span>
              <span className="block text-[10px] text-muted">{post.author.role}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1.5">
            <Calendar size={14} />
            <span>{post.publishDate}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Clock size={14} />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Visual Header Representation */}
        <div className="relative h-64 sm:h-96 rounded-3xl bg-neutral-900 border border-border flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-black via-neutral-950 to-neutral-900 opacity-90" />
          <div className="absolute w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
          <div className="z-10 text-center p-8">
            <span className="text-[10px] uppercase font-bold tracking-widest text-muted block mb-2">Article Hub Visual</span>
            <span className="text-2xl font-heading font-extrabold text-foreground max-w-lg block mx-auto leading-normal">
              {post.title}
            </span>
          </div>
        </div>

        {/* Article Layout (ToC Sidebar Left, Content Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* Left Side: ToC and Share */}
          <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-32 h-fit">
            <div className="border border-border p-4 rounded-2xl bg-surface/30 space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Article Outline
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#intro" className="text-muted hover:text-primary transition-colors block">
                    Introduction
                  </a>
                </li>
                <li>
                  <a href="#core-shifting" className="text-muted hover:text-primary transition-colors block">
                    Core Focus
                  </a>
                </li>
                <li>
                  <a href="#practical-tips" className="text-muted hover:text-primary transition-colors block">
                    Practical Tips
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted pl-1">
                Share Article
              </h4>
              <div className="flex items-center space-x-2">
                <button className="p-2 rounded-full border border-border hover:bg-surface text-foreground hover:text-primary transition-all flex items-center justify-center" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </button>
                <button className="p-2 rounded-full border border-border hover:bg-surface text-foreground hover:text-primary transition-all flex items-center justify-center" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
                </button>
                <button className="p-2 rounded-full border border-border hover:bg-surface text-foreground hover:text-primary transition-all flex items-center justify-center" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Core Content */}
          <div className="lg:col-span-9 space-y-8">
            <div
              id="article-content"
              className="prose prose-invert prose-sm sm:prose max-w-none text-muted leading-relaxed space-y-6 text-sm"
            >
              {/* Parse double newlines into paragraph tags for simple rendering */}
              {post.content.split("\n\n").map((para, idx) => {
                if (para.startsWith("###")) {
                  return (
                    <h3 key={idx} className="font-heading text-lg font-bold text-foreground pt-4 border-b border-border pb-1">
                      {para.replace("###", "").trim()}
                    </h3>
                  );
                }
                if (para.startsWith("1.") || para.startsWith("*")) {
                  const listItems = para.split("\n");
                  return (
                    <ul key={idx} className="space-y-2 pl-4 list-disc text-xs sm:text-sm">
                      {listItems.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          {item.replace(/^\d+\.\s+/, "").replace(/^\*\s+/, "").trim()}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx}>{para}</p>;
              })}
            </div>

            {/* Tags footer */}
            <div className="flex flex-wrap gap-2 pt-6 border-t border-border/60">
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs text-muted bg-surface border border-border px-3 py-1 rounded-md"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Reading */}
      <section className="space-y-8 border-t border-border pt-12">
        <h3 className="font-heading text-2xl font-bold">Related Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedPosts.map((rp) => (
            <div
              key={rp.slug}
              className="border border-border bg-surface p-6 rounded-2xl flex flex-col justify-between hover:border-primary/20 transition-all group"
            >
              <div className="space-y-3">
                <span className="text-[9px] uppercase tracking-wider text-primary font-bold">
                  {rp.category}
                </span>
                <h4 className="font-heading font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                  {rp.title}
                </h4>
                <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                  {rp.summary}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between">
                <span className="text-[10px] text-muted">{rp.publishDate}</span>
                <Link
                  href={`/blog/${rp.slug}`}
                  className="flex items-center space-x-1 text-xs font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-wider text-[9px]"
                >
                  <span>Read Article</span>
                  <ArrowLeft size={10} className="rotate-180" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
