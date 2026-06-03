"use client";

import React from "react";
import Link from "next/link";
import { Star, Heart, Quote, ChevronRight } from "lucide-react";
import testimonialsData from "@/data/testimonials.json";

export default function TestimonialsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <Heart size={12} className="fill-primary text-primary" />
          <span>Client Satisfaction</span>
          <Heart size={12} className="fill-primary text-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Client Testimonials
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Read what department heads, organizers, and corporate directors say about our branding consistency, motion pacing, and production workflows.
        </p>
      </div>

      {/* Grid of Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((test) => (
          <div
            key={test.id}
            className="glass-card rounded-2xl border border-border p-6 sm:p-8 flex flex-col justify-between space-y-6 relative group"
          >
            <div className="absolute top-6 right-6 opacity-5 text-foreground">
              <Quote size={40} />
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-1">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted italic leading-relaxed pt-2">
                &quot;{test.review}&quot;
              </p>
            </div>

            <div className="pt-6 border-t border-border/40 flex justify-between items-end">
              <div>
                <h4 className="font-heading font-bold text-sm text-foreground">
                  {test.name}
                </h4>
                <p className="text-[10px] text-muted">
                  {test.designation}
                </p>
                <p className="text-[10px] text-primary font-semibold mt-0.5">
                  {test.company}
                </p>
              </div>

              {test.projectSlug && (
                <Link
                  href={`/portfolio/${test.projectSlug}`}
                  className="flex items-center space-x-1 text-[9px] font-bold text-muted hover:text-primary transition-colors uppercase tracking-wider"
                >
                  <span>Read Story</span>
                  <ChevronRight size={10} />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Trust factors */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-border text-center space-y-8 max-w-4xl mx-auto">
        <h3 className="font-heading font-bold text-xl sm:text-2xl">
          Why Northeast India&apos;s Organizations Trust Barun Bordoloi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-left pt-4">
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-sm text-primary">Reliability</h4>
            <p className="text-xs text-muted leading-relaxed">
              We understand government regulatory guidelines, TV-safe margins, and high-fidelity specifications, ensuring zero delays in broadcast or launch timelines.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-sm text-primary">Integration</h4>
            <p className="text-xs text-muted leading-relaxed">
              Combining visual artistry with prompt-engineering AI outputs to scale up campaign output tenfold without sacrificing branding rules.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-sm text-primary">Clarity</h4>
            <p className="text-xs text-muted leading-relaxed">
              Every package is handed over with structured assets folders, vectors, fonts, guidelines, and formats, making local execution simple.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="border border-border bg-surface/50 rounded-2xl p-8 text-center space-y-4 max-w-2xl mx-auto">
        <h3 className="font-heading font-bold text-lg">
          Ready to launch your project?
        </h3>
        <p className="text-xs text-muted">
          Use the interactive calculator to estimate your design pricing, or chat directly on WhatsApp.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/pricing"
            className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-md uppercase tracking-wider transition-all shadow-md glow-primary"
          >
            Compute Project Price
          </Link>
          <a
            href="https://wa.me/917002339624"
            target="_blank"
            className="px-6 py-2.5 bg-accent-custom hover:bg-surface border border-border text-foreground text-xs font-bold rounded-md uppercase tracking-wider transition-all"
          >
            Ask a Question
          </a>
        </div>
      </section>
    </div>
  );
}
