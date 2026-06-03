import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Trophy, Clock, Tag, User } from "lucide-react";
import { getProjects } from "@/lib/db";
import ImageSlider from "@/components/ImageSlider";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Combine cover and additional images
  const allImages = project.images && project.images.length > 0
    ? project.images
    : (project.image ? [project.image] : []);

  // Find related projects (same category, excluding current project)
  const relatedProjects = projects
    .filter((p) => p.category === project.category && p.slug !== project.slug)
    .slice(0, 3);

  // If there are no related projects in the same category, grab any other projects
  const fallbacks = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const displayRelated = relatedProjects.length > 0 ? relatedProjects : fallbacks;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Back button */}
      <div>
        <Link
          href="/portfolio"
          className="inline-flex items-center space-x-2 text-xs font-bold text-muted hover:text-primary uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Hero Header */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-border relative overflow-hidden space-y-6">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="space-y-4 max-w-4xl">
          <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
            {project.category}
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            {project.title}
          </h1>
        </div>

        {/* Project Meta Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border/60">
          <div className="flex items-start space-x-3">
            <User className="text-primary mt-1 shrink-0" size={18} />
            <div>
              <span className="block text-[10px] text-muted uppercase tracking-wider">Client</span>
              <span className="text-sm font-bold text-foreground">{project.client}</span>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Clock className="text-primary mt-1 shrink-0" size={18} />
            <div>
              <span className="block text-[10px] text-muted uppercase tracking-wider">Timeline</span>
              <span className="text-sm font-bold text-foreground">{project.year}</span>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Tag className="text-primary mt-1 shrink-0" size={18} />
            <div>
              <span className="block text-[10px] text-muted uppercase tracking-wider">Core Category</span>
              <span className="text-sm font-bold text-foreground">{project.category}</span>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Trophy className="text-primary mt-1 shrink-0" size={18} />
            <div>
              <span className="block text-[10px] text-muted uppercase tracking-wider">Outcome Metrics</span>
              <span className="text-sm font-bold text-foreground">Delivered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image Showcase Slider */}
      {allImages.length > 0 && (
        <section className="w-full">
          <ImageSlider images={allImages} title={project.title} />
        </section>
      )}

      {/* Main Content Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side details */}
        <div className="lg:col-span-8 space-y-12">
          {/* Overview */}
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold border-b border-border pb-3">
              Project Overview
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Challenge & Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-foreground">
                The Creative Challenge
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-primary">
                Our Strategic Response
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {project.strategy}
              </p>
            </div>
          </div>

          {/* Process Steps */}
          {project.process && project.process.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold border-b border-border pb-3">
                Design & Animation Process
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.process.map((step, idx) => (
                  <div key={idx} className="border border-border p-5 rounded-xl space-y-2">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                      Step 0{idx + 1}: {step.step}
                    </span>
                    <p className="text-xs text-muted leading-relaxed pt-2">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          <div className="bg-surface/50 border border-border p-6 sm:p-8 rounded-2xl space-y-4">
            <div className="flex items-center space-x-2 text-primary">
              <CheckCircle2 size={20} />
              <h3 className="font-heading font-bold text-lg">Campaign Results</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              {project.results}
            </p>
          </div>
        </div>

        {/* Right Side deliverables & testimonials */}
        <div className="lg:col-span-4 space-y-8">
          {/* Deliverables List */}
          <div className="glass-card p-6 rounded-2xl border border-border space-y-4">
            <h3 className="font-heading font-bold text-sm tracking-wider uppercase text-foreground">
              Project Deliverables
            </h3>
            <ul className="space-y-2.5 text-xs text-muted">
              {project.deliverables.map((del, idx) => (
                <li key={idx} className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Testimonial */}
          {project.testimonial && (
            <div className="border border-border bg-surface p-6 rounded-2xl space-y-4">
              <p className="text-xs text-muted italic leading-relaxed">
                &quot;{project.testimonial.text}&quot;
              </p>
              <div className="text-[10px]">
                <strong className="block text-foreground">{project.testimonial.author}</strong>
                <span className="text-muted">Client Feedback</span>
              </div>
            </div>
          )}

          {/* Contact Direct Link */}
          <div className="glass-card p-6 rounded-2xl border border-primary/20 text-center space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary">
              Need similar work?
            </h4>
            <p className="text-[11px] text-muted leading-relaxed">
              Discuss similar campaigns and custom visual branding packages.
            </p>
            <Link
              href="/contact"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-primary hover:bg-primary-hover text-black text-xs font-bold tracking-widest uppercase transition-all"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="space-y-8 border-t border-border pt-12">
        <h2 className="font-heading text-2xl font-bold">
          Related Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayRelated.map((rp) => (
            <div
              key={rp.slug}
              className="border border-border bg-surface hover:border-primary/20 rounded-xl overflow-hidden p-5 flex flex-col justify-between group transition-all"
            >
              <div className="space-y-3">
                <span className="text-[9px] uppercase tracking-wider text-primary font-bold">
                  {rp.category}
                </span>
                <h3 className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors">
                  {rp.title}
                </h3>
                <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                  {rp.overview}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between">
                <span className="text-[10px] text-muted">{rp.client}</span>
                <Link
                  href={`/portfolio/${rp.slug}`}
                  className="flex items-center space-x-1 text-xs font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-wider text-[9px]"
                >
                  <span>View Details</span>
                  <ArrowUpRight size={10} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
