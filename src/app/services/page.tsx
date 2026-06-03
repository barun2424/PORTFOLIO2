"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import servicesData from "@/data/services.json";

const serviceGroups = {
  "All": servicesData,
  "Branding & Design": servicesData.filter((s) =>
    ["branding", "logo-design", "event-branding", "store-branding"].includes(s.slug)
  ),
  "UI/UX & Web": servicesData.filter((s) =>
    ["website-design", "uiux-design", "mobile-app-design"].includes(s.slug)
  ),
  "Motion & Broadcasting": servicesData.filter((s) =>
    ["logo-motion-design", "motion-graphics", "video-editing", "broadcasting-media-production"].includes(s.slug)
  ),
  "AI & 3D Tech": servicesData.filter((s) =>
    ["ai-video-generation", "ai-image-generation", "ai-content-creation", "ar-filters", "3d-modeling", "3d-rendering"].includes(s.slug)
  ),
  "Consultation": servicesData.filter((s) =>
    ["consultation"].includes(s.slug)
  )
};

export default function ServicesPage() {
  const [selectedGroup, setSelectedGroup] = useState("All");

  const currentServices = useMemo(() => {
    return serviceGroups[selectedGroup as keyof typeof serviceGroups] || servicesData;
  }, [selectedGroup]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <span className="w-8 h-[1px] bg-primary" />
          <span>Our Offerings</span>
          <span className="w-8 h-[1px] bg-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Creative Services
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
          From visual identity system mapping to live broadcast overlay design and generative AI content production, we build premium brand assets.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 justify-center border-b border-border pb-6">
        {Object.keys(serviceGroups).map((groupName) => (
          <button
            key={groupName}
            onClick={() => setSelectedGroup(groupName)}
            className={`px-4 py-2.5 text-xs font-semibold rounded-full border transition-all ${
              selectedGroup === groupName
                ? "bg-primary border-primary text-black"
                : "bg-surface border-border text-foreground hover:border-muted"
            }`}
          >
            {groupName}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentServices.map((service) => (
          <div
            key={service.slug}
            className="glass-card rounded-2xl border border-border p-6 sm:p-8 hover:border-primary/30 flex flex-col justify-between group transition-all"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase tracking-wider text-primary font-bold bg-primary/10 px-2.5 py-0.5 rounded">
                  {service.price}
                </span>
              </div>
              <h3 className="font-heading font-bold text-xl group-hover:text-primary transition-colors pt-2">
                {service.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {service.shortDescription}
              </p>
              
              {/* Feature list preview */}
              <div className="pt-4 border-t border-border/40 space-y-2">
                <span className="text-[10px] font-bold text-foreground/80 block mb-1.5 uppercase">
                  Key Deliverables
                </span>
                {service.deliverables.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-[11px] text-muted">
                    <CheckCircle2 size={12} className="text-primary shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between gap-4">
              <Link
                href={`/services/${service.slug}`}
                className="flex items-center space-x-1.5 text-xs font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-widest text-[10px]"
              >
                <span>Full Details</span>
                <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`https://wa.me/917002339624?text=${encodeURIComponent(`Hi Barun, I am interested in your service: ${service.title}. Let's discuss!`)}`}
                target="_blank"
                className="p-2 rounded-lg bg-surface hover:bg-primary border border-border text-foreground hover:text-black transition-all"
                title="Discuss on WhatsApp"
              >
                <MessageSquare size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Estimator banner redirection */}
      <section className="glass-card rounded-3xl p-8 border border-border flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-2">
          <h3 className="font-heading font-bold text-lg sm:text-xl">
            Want to estimate a custom creative project budget?
          </h3>
          <p className="text-xs text-muted max-w-xl">
            Select items, quantities, complexity, and schedules to compute a custom price rate instantly.
          </p>
        </div>
        <Link
          href="/pricing"
          className="px-6 py-3 bg-primary hover:bg-primary-hover text-black font-bold text-xs rounded-full uppercase tracking-wider transition-all shadow-md glow-primary"
        >
          Open Quote Calculator
        </Link>
      </section>
    </div>
  );
}
