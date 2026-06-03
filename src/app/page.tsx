"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Trophy,
  Video,
  Compass,
  Star,
  Calendar,
  MessageSquare
} from "lucide-react";
import projectsData from "@/data/projects.json";
import servicesData from "@/data/services.json";
import clientsData from "@/data/clients.json";
import testimonialsData from "@/data/testimonials.json";

export default function HomePage() {
  const [projects, setProjects] = useState(projectsData);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const featuredServices = servicesData.filter((s) =>
    [
      "branding",
      "logo-design",
      "website-design",
      "motion-graphics",
      "ai-video-generation",
      "ai-image-generation",
      "broadcasting-media-production",
      "event-branding",
      "3d-rendering"
    ].includes(s.slug)
  );

  // Stats definition
  const stats = [
    { value: "7+", label: "Years Experience" },
    { value: "500+", label: "Projects Completed" },
    { value: "100+", label: "Happy Clients" },
    { value: "15+", label: "Government Campaigns" },
    { value: "10+", label: "Sports Media Broadcasts" }
  ];

  return (
    <div className="space-y-16 md:space-y-24 lg:space-y-32 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-primary/3 blur-[140px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider">
              <Star size={12} className="fill-primary" />
              <span>Northeast India&apos;s Elite Branding & Design Studio</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none break-words">
              BARUN <span className="text-primary text-glow-primary animate-neon-loop">BORDOLOI</span>
            </h1>

            <p className="text-xs sm:text-lg md:text-2xl font-medium text-foreground/90 max-w-3xl mx-auto leading-relaxed font-heading px-2">
              Creative Designer • Branding Specialist • AI Creator • Broadcaster • Motion Designer • UI/UX Designer • Website Designer • 3D Artist
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xs sm:text-base md:text-lg text-muted max-w-2xl mx-auto leading-relaxed px-4"
          >
            Helping businesses, startups, government organizations, sports associations, and creators build powerful brands through design, AI, broadcasting, technology, and digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-xs sm:max-w-none mx-auto w-full sm:w-auto px-4"
          >
            <Link
              href="/portfolio"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-black font-bold rounded-full transition-all duration-300 glow-primary glow-primary-hover uppercase tracking-wider text-xs"
            >
              <span>View Portfolio</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto flex items-center justify-center px-8 py-3.5 bg-accent-custom hover:bg-surface border border-border text-foreground font-bold rounded-full transition-all duration-300 uppercase tracking-wider text-xs"
            >
              Get Quote
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto flex items-center justify-center px-8 py-3.5 bg-background hover:bg-accent-custom border border-primary/30 hover:border-primary text-primary hover:text-white font-bold rounded-full transition-all duration-300 uppercase tracking-wider text-xs"
            >
              Hire Me
            </Link>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-6 text-xs sm:text-sm text-muted px-4"
          >
            <Link href="https://wa.me/917002339624" target="_blank" className="hover:text-primary transition-colors">
              WhatsApp
            </Link>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-border" />
            <Link href="https://www.instagram.com/kidwithart/" target="_blank" className="hover:text-primary transition-colors">
              Instagram
            </Link>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-border" />
            <Link href="https://www.behance.net/barunbordoloi" target="_blank" className="hover:text-primary transition-colors">
              Behance
            </Link>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-border" />
            <Link href="https://www.linkedin.com/in/barun-bordoloi-0b072a17a/" target="_blank" className="hover:text-primary transition-colors">
              LinkedIn
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Client Logo Ticker */}
      <section className="py-10 border-y border-border bg-surface/50 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 mb-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted text-center">
            Trusted by Government Bodies, Sports Associations, and Corporate Leaders
          </p>
        </div>

        <div className="w-full relative">
          <div className="animate-ticker flex space-x-12 items-center">
            {/* Standard duplicates to make ticker infinite */}
            {[...clientsData, ...clientsData].map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="flex items-center space-x-3 px-6 py-2 rounded-lg border border-border bg-background/50 hover:border-primary/30 transition-colors shrink-0"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                <span className="text-sm font-bold text-foreground/80 tracking-wide font-heading">{client.name}</span>
                <span className="text-[9px] bg-accent-custom text-muted px-1.5 py-0.5 rounded font-sans uppercase">
                  {client.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="w-8 h-[1px] bg-primary" />
              <span>The Creative Story</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bridging the gap between Art, Technology & Strategy
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              For over 7 years, Barun Bordoloi has served as a multidisciplinary director pushing the boundaries of branding, live sports broadcasting, government communications, and digital experiences in Northeast India.
            </p>
            <p className="text-sm text-muted leading-relaxed">
              We leverage cutting-edge artificial intelligence, 3D engines, and graphic methodologies to create identities that leave an impact. Whether it&apos;s styling a state police awareness asset or shaping tournament aesthetics on live national TV, we execute with precision.
            </p>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 font-bold text-xs uppercase tracking-widest text-primary hover:text-primary-hover transition-colors"
              >
                <span>Read Full Biography</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-6 rounded-2xl border border-border space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg text-primary w-fit">
                <Shield size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg">Government Communications</h3>
              <p className="text-xs text-muted leading-relaxed">
                Trusted by official departments (Assam Police, Manipur Gov, BTR) to craft safe, inclusive, and modern social media media alerts.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-border space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg text-primary w-fit">
                <Trophy size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg">Sports Broadcasting</h3>
              <p className="text-xs text-muted leading-relaxed">
                Shaping the aesthetics of tournaments (Durand Cup, Assam Olympic Association) with real-time dynamic overlay assets and stadium branding.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-border space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg text-primary w-fit">
                <Video size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg">AI Content Generation</h3>
              <p className="text-xs text-muted leading-relaxed">
                Pioneering AI video generation and upscaled artwork generation, enabling hyper-realistic branding clips with cinematic workflows.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-border space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg text-primary w-fit">
                <Compass size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg">Creative Direction</h3>
              <p className="text-xs text-muted leading-relaxed">
                From logo sketches and high-fidelity UI screens to 3D product rendering, we consult and build brands from scratch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-surface/30 border-y border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
                <span className="w-8 h-[1px] bg-primary" />
                <span>Expertise Modules</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
                Featured Creative Services
              </h2>
            </div>
            <Link
              href="/services"
              className="flex items-center space-x-2 px-6 py-3 border border-border hover:border-primary rounded-full transition-all text-xs font-bold tracking-widest text-foreground hover:text-primary uppercase"
            >
              <span>Explore All 18 Services</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.slice(0, 6).map((service) => (
              <div
                key={service.slug}
                className="glass-card p-6 rounded-2xl border border-border hover:border-primary/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="pt-6 border-t border-border/60 mt-6 flex items-center justify-between text-xs">
                  <span className="font-bold text-primary">{service.priceDetail.split("starting")[0]}</span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex items-center space-x-1 font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-widest text-[10px]"
                  >
                    <span>Details</span>
                    <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="w-8 h-[1px] bg-primary" />
              <span>Studio Showcase</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              High-Impact Case Studies
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="flex items-center space-x-2 px-6 py-3 border border-border hover:border-primary rounded-full transition-all text-xs font-bold tracking-widest text-foreground hover:text-primary uppercase"
          >
            <span>Browse Full Gallery</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.slug}
              className="glass-card rounded-2xl border border-border hover:border-primary/30 overflow-hidden flex flex-col justify-between group transition-all"
            >
              <div>
                {/* Visual Placeholder or Premium Mockup representation */}
                <div className="relative h-48 bg-neutral-900 border-b border-border flex items-center justify-center overflow-hidden">
                  {/* Premium gradient mesh design */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black to-neutral-800 opacity-90" />
                  <div className="absolute w-40 h-40 rounded-full bg-primary/10 blur-2xl group-hover:scale-125 transition-transform duration-500" />
                  <div className="z-10 text-center p-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary block mb-2">
                      {project.category}
                    </span>
                    <h3 className="font-heading font-black text-lg text-foreground px-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-center text-xs text-muted border-b border-border/40 pb-3">
                    <span>Client: <strong className="text-foreground">{project.client}</strong></span>
                    <span>Year: <strong className="text-foreground">{project.year}</strong></span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {project.overview}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg border border-border hover:border-primary bg-background hover:bg-primary/5 hover:text-primary transition-all text-xs font-bold tracking-wider uppercase"
                >
                  <span>Read Case Study</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-surface/50 border-y border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <span className="block text-4xl sm:text-5xl font-heading font-extrabold text-primary text-glow-primary">
                  {stat.value}
                </span>
                <span className="block text-xs uppercase tracking-widest text-muted font-bold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <span className="w-8 h-[1px] bg-primary" />
            <span>Success Reviews</span>
            <span className="w-8 h-[1px] bg-primary" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
            What Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.slice(0, 3).map((test) => (
            <div
              key={test.id}
              className="glass-card p-6 rounded-2xl border border-border flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted italic leading-relaxed">
                  &quot;{test.review}&quot;
                </p>
              </div>
              <div className="pt-6 border-t border-border mt-6">
                <h4 className="font-heading font-bold text-sm text-foreground">{test.name}</h4>
                <p className="text-[10px] text-muted">{test.designation}, {test.company}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center space-x-2 text-xs font-bold tracking-widest text-primary hover:text-primary-hover uppercase"
          >
            <span>View All Client Reviews</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>


      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-border/80 text-center relative overflow-hidden space-y-6">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
          <h2 className="font-heading text-3xl sm:text-5xl font-black tracking-tight">
            Let&apos;s build a <span className="text-primary text-glow-primary">world-class</span> brand.
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Have a project in branding, motion graphics, website UI/UX, or AI media? Get an instant project budget estimate or schedule a strategy consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              href="/pricing"
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-primary hover:bg-primary-hover text-black font-bold rounded-full transition-all duration-300 glow-primary glow-primary-hover uppercase tracking-wider text-xs"
            >
              <span>Interactive Quote Estimator</span>
            </Link>
            <Link
              href="/book-consultation"
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-accent-custom hover:bg-surface border border-border text-foreground font-bold rounded-full transition-all duration-300 uppercase tracking-wider text-xs"
            >
              <Calendar size={14} className="mr-1" />
              <span>Book Discovery Call</span>
            </Link>
            <a
              href="https://wa.me/917002339624"
              target="_blank"
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-background hover:bg-accent-custom border border-primary/20 hover:border-primary text-primary hover:text-white font-bold rounded-full transition-all duration-300 uppercase tracking-wider text-xs"
            >
              <MessageSquare size={14} className="mr-1" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
