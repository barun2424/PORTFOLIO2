"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Search, ArrowRight, CheckCircle2 } from "lucide-react";
import blogData from "@/data/blog.json";

export default function BlogPage() {
  const [blogs, setBlogs] = useState(blogData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [newsletterName, setNewsletterName] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  useEffect(() => {
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setBlogs(data);
        }
      })
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  const categories = useMemo(() => {
    const list = new Set<string>();
    blogs.forEach((post) => {
      if (post.category) list.add(post.category);
    });
    return ["All", ...Array.from(list)];
  }, [blogs]);

  const filteredPosts = useMemo(() => {
    return blogs.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [blogs, searchQuery, selectedCategory]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newsletterName,
          email: newsletterEmail
        })
      });
      if (res.ok) {
        setEmailSubscribed(true);
        setNewsletterName("");
        setNewsletterEmail("");
      }
    } catch (error) {
      console.error("Error subscribing to newsletter:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <span className="w-8 h-[1px] bg-primary" />
          <span>Knowledge Hub</span>
          <span className="w-8 h-[1px] bg-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Articles & Insights
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Sharing lessons, workflows, and analyses on brand identities, sports marketing, television overlay safe margins, and generative AI video.
        </p>
      </div>

      {/* Grid Layout (Articles left, Sidebar right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column - Articles */}
        <div className="lg:col-span-8 space-y-10">
          {/* Search & Categories */}
          <div className="space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-muted h-4 w-4" />
              <input
                type="text"
                placeholder="Search articles by title, tag, summary..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface border border-border rounded-full pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
                    selectedCategory === cat
                      ? "bg-primary border-primary text-black"
                      : "bg-surface border-border text-foreground hover:border-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Posts list */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="glass-card rounded-2xl border border-border hover:border-primary/20 overflow-hidden flex flex-col justify-between group transition-all"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center space-x-3 text-[10px] text-muted">
                      <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold uppercase">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-heading font-bold text-xl group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-2">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="text-[9px] text-muted bg-accent-custom px-2 py-0.5 rounded border border-border/40">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-border/40 mt-4 flex items-center justify-between text-xs">
                    <span className="text-[10px] text-muted">{post.publishDate}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center space-x-1 font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-widest text-[10px]"
                    >
                      <span>Read Post</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-2 border border-dashed border-border rounded-2xl">
              <p className="text-muted text-sm">No articles match your query parameters.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="text-xs font-bold text-primary underline"
              >
                Reset Selection
              </button>
            </div>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          {/* Newsletter Box */}
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border space-y-6">
            <h3 className="font-heading font-bold text-lg text-foreground">
              Creative Newsletter
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              Subscribe to get updates on branding case studies, motion presets guides, and AI art prompting techniques.
            </p>

            {emailSubscribed ? (
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl space-y-2 text-center text-primary">
                <CheckCircle2 className="mx-auto" size={24} />
                <h4 className="font-bold text-sm">Subscription Confirmed!</h4>
                <p className="text-[10px] opacity-80">You will receive the next newsletter cycle.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={newsletterName}
                  onChange={(e) => setNewsletterName(e.target.value)}
                  className="w-full bg-background border border-border text-foreground text-xs rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-background border border-border text-foreground text-xs rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg text-xs font-bold bg-primary hover:bg-primary-hover text-black transition-all glow-primary"
                >
                  <span>Subscribe Hub</span>
                </button>
              </form>
            )}
          </div>

          {/* Social Profiles Direct Links */}
          <div className="border border-border bg-surface p-6 rounded-2xl space-y-4">
            <h3 className="font-heading font-bold text-sm tracking-wider uppercase text-foreground">
              Highlights Streams
            </h3>
            <div className="space-y-3 text-xs">
              <a
                href="https://www.instagram.com/kidwithart/"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>Instagram Reels Feed</span>
                <span className="text-[10px] text-primary">@kidwithart</span>
              </a>
              <a
                href="https://www.behance.net/barunbordoloi"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>Behance Projects Showcase</span>
                <span className="text-[10px] text-primary">Bē Portfolio</span>
              </a>
              <a
                href="https://www.linkedin.com/in/barun-bordoloi-0b072a17a/"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>LinkedIn Design Writing</span>
                <span className="text-[10px] text-primary">Barun Bordoloi</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
