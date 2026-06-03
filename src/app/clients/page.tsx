"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Trophy, Briefcase, GraduationCap, ChevronRight, Star } from "lucide-react";
import clientsData from "@/data/clients.json";
import testimonialsData from "@/data/testimonials.json";

export default function ClientsPage() {
  const [selectedGroup, setSelectedGroup] = useState("All");

  const categories = ["All", "Government", "Sports", "Corporate", "Education"];

  const filteredClients = clientsData.filter((c) => {
    return selectedGroup === "All" || c.category === selectedGroup;
  });

  const categoryIcons = {
    "Government": <Building2 size={16} className="text-primary" />,
    "Sports": <Trophy size={16} className="text-primary" />,
    "Corporate": <Briefcase size={16} className="text-primary" />,
    "Education": <GraduationCap size={16} className="text-primary" />
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <span className="w-8 h-[1px] bg-primary" />
          <span>Partner Directory</span>
          <span className="w-8 h-[1px] bg-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Client Base
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Over 7 years of collaborating with governmental agencies, regional sports councils, educational organizations, and companies in India.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center border-b border-border pb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedGroup(cat)}
            className={`px-4 py-2.5 text-xs font-semibold rounded-full border transition-all ${
              selectedGroup === cat
                ? "bg-primary border-primary text-black"
                : "bg-surface border-border text-foreground hover:border-muted"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <div
            key={client.id}
            className="border border-border bg-surface p-6 rounded-2xl flex flex-col justify-between hover:border-primary/20 transition-all group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted">
                  Client ID: {client.id}
                </span>
                <span className="flex items-center space-x-1.5 text-[9px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase">
                  {categoryIcons[client.category as keyof typeof categoryIcons]}
                  <span>{client.category}</span>
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                {client.name}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {client.description}
              </p>
            </div>

            {/* Check if client has a case study matching the ID/name */}
            <div className="pt-4 border-t border-border/40 mt-6 flex justify-between items-center text-xs">
              <span className="text-[10px] text-muted">Assam • Manipur • BTR</span>
              <Link
                href="/portfolio"
                className="flex items-center space-x-1 font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-widest text-[9px]"
              >
                <span>View Case Studies</span>
                <ChevronRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Highlights / Testimonial integration */}
      <section className="space-y-8 border-t border-border pt-16">
        <div className="text-center space-y-3">
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">
            Client Success Records
          </h3>
          <p className="text-xs text-muted max-w-md mx-auto">
            Reviews from verified agency contacts representing public service departments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonialsData.slice(0, 4).map((test) => (
            <div
              key={test.id}
              className="glass-card p-6 rounded-2xl border border-border flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded uppercase">
                    {test.category} Campaign
                  </span>
                  <div className="flex items-center space-x-0.5">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={12} className="fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-muted italic leading-relaxed">
                  &quot;{test.review}&quot;
                </p>
              </div>
              <div className="border-t border-border/40 pt-4 flex justify-between items-center">
                <div>
                  <h4 className="font-heading font-bold text-xs text-foreground">{test.name}</h4>
                  <p className="text-[9px] text-muted">{test.designation}, {test.company}</p>
                </div>
                {test.projectSlug && (
                  <Link
                    href={`/portfolio/${test.projectSlug}`}
                    className="flex items-center space-x-1 font-bold text-primary hover:underline text-[9px] uppercase tracking-wider"
                  >
                    <span>Read Study</span>
                    <ChevronRight size={10} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
