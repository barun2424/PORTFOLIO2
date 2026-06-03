"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Trophy, Shield, Building2, Award } from "lucide-react";
import projectsData from "@/data/projects.json";

export default function CaseStudiesPage() {

  const categoryIcons = {
    "Government Campaigns": <Shield size={18} className="text-primary" />,
    "Sports Branding": <Trophy size={18} className="text-primary" />,
    "Branding": <Building2 size={18} className="text-primary" />,
    "Event Branding": <Award size={18} className="text-primary" />
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <span className="w-8 h-[1px] bg-primary" />
          <span>Strategic Outcomes</span>
          <span className="w-8 h-[1px] bg-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Creative Case Studies
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Deep-dives into major government campaign visuals, sports broadcast packaging, and visual systems designed for high civic impact and commercial growth.
        </p>
      </div>

      {/* Case studies list */}
      <div className="space-y-12">
        {projectsData.map((project, idx) => (
          <div
            key={project.slug}
            className="glass-card rounded-3xl border border-border overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 hover:border-primary/20 transition-all"
          >
            {/* Visual Column */}
            <div className="lg:col-span-4 relative bg-neutral-900 border border-border rounded-2xl min-h-[220px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-black to-neutral-800 opacity-90" />
              <div className="absolute w-32 h-32 rounded-full bg-primary/5 blur-2xl" />
              <div className="z-10 text-center p-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary block mb-2">
                  Case 0{idx + 1}
                </span>
                <span className="text-xl font-heading font-black text-foreground block max-w-[220px] mx-auto leading-normal">
                  {project.title.split(" ").slice(0, 4).join(" ")}
                </span>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-4 items-center text-xs">
                  <span className="flex items-center space-x-1.5 font-bold text-primary uppercase">
                    {categoryIcons[project.category as keyof typeof categoryIcons] || <Building2 size={14} />}
                    <span>{project.category}</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-border" />
                  <span className="text-muted">Client: <strong>{project.client}</strong></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-border" />
                  <span className="text-muted">Year: <strong>{project.year}</strong></span>
                </div>

                <h3 className="font-heading font-bold text-2xl text-foreground">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {project.overview}
                </p>

                {/* Challenge & Results Sneak Peek */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="border border-border/60 bg-surface/35 p-4 rounded-xl">
                    <span className="text-[10px] font-bold text-foreground block mb-1 uppercase">
                      The Challenge
                    </span>
                    <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="border border-border/60 bg-surface/35 p-4 rounded-xl">
                    <span className="text-[10px] font-bold text-primary block mb-1 uppercase">
                      Strategic Result
                    </span>
                    <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                      {project.results}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/40 flex justify-between items-center text-xs">
                <div className="flex flex-wrap gap-1">
                  {project.deliverables.slice(0, 3).map((d, i) => (
                    <span key={i} className="bg-accent-custom border border-border/50 text-[9px] px-2 py-0.5 rounded text-muted">
                      {d}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="flex items-center space-x-1.5 px-5 py-2.5 bg-primary hover:bg-primary-hover text-black text-[10px] font-bold rounded-lg uppercase tracking-wider transition-all"
                >
                  <span>Read Study</span>
                  <ArrowRight size={10} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust banner */}
      <section className="glass-card rounded-3xl p-8 border border-border text-center space-y-6 max-w-4xl mx-auto">
        <h3 className="font-heading font-bold text-lg sm:text-xl">
          Interested in creating a campaign with Barun Bordoloi?
        </h3>
        <p className="text-xs text-muted max-w-lg mx-auto">
          We draft wireframes, visual moodboards, and outline technical pipelines (safe margins, asset directories) before commencing full animations.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/contact"
            className="px-6 py-3 bg-primary hover:bg-primary-hover text-black font-bold text-xs rounded-full uppercase tracking-wider transition-all glow-primary"
          >
            Initiate Project Inquiry
          </Link>
          <Link
            href="/book-consultation"
            className="px-6 py-3 border border-border hover:border-primary text-foreground hover:text-primary font-bold text-xs rounded-full uppercase tracking-wider transition-all"
          >
            Schedule Strategy Call
          </Link>
        </div>
      </section>
    </div>
  );
}
