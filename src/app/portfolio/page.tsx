"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, ArrowRight, X } from "lucide-react";
import projectsData from "@/data/projects.json";

export default function PortfolioPage() {
  const [projects, setProjects] = useState(projectsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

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

  // List of all categories found in the project data
  const categories = useMemo(() => {
    const list = new Set<string>();
    projects.forEach((p) => {
      if (p.category) list.add(p.category);
    });
    return ["All", ...Array.from(list)];
  }, [projects]);

  // Filter projects by search query and category
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.deliverables.some((d) => d.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [projects, searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <span className="w-8 h-[1px] bg-primary" />
          <span>Case Studies & Works</span>
          <span className="w-8 h-[1px] bg-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Creative Portfolio
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Exploring campaigns spanning government communications, sports branding overlays, AI assets, 3D render mockups, and corporate visual systems.
        </p>
      </div>

      {/* Search & Filter bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-6 border-b border-border">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-3.5 text-muted h-4 w-4" />
          <input
            type="text"
            placeholder="Search projects, client names, deliverables..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-border rounded-full pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3.5 text-muted hover:text-foreground"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filter Toggle Mobile */}
        <div className="flex w-full md:w-auto gap-2 items-center justify-between">
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="md:hidden flex items-center space-x-2 px-4 py-2.5 bg-surface border border-border text-sm rounded-lg text-foreground w-full justify-center"
          >
            <SlidersHorizontal size={14} />
            <span>Category Filters</span>
          </button>
        </div>

        {/* Desktop Categories List */}
        <div className="hidden md:flex flex-wrap gap-2 justify-end max-w-2xl">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all ${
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

      {/* Mobile Drawer Filters */}
      {showFiltersMobile && (
        <div className="md:hidden glass-card p-4 rounded-xl border border-border space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted">
            Categories
          </h4>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowFiltersMobile(false);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border ${
                  selectedCategory === cat
                    ? "bg-primary border-primary text-black"
                    : "bg-surface border-border text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Portfolio Grid */}
      <AnimatePresence mode="popLayout">
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.slug}
                className="glass-card rounded-2xl border border-border hover:border-primary/30 overflow-hidden flex flex-col justify-between group transition-all"
              >
                <div>
                  {/* Image Placeholder with high-end style */}
                  <div className="relative h-48 bg-neutral-900 border-b border-border flex items-center justify-center overflow-hidden">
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
                    <p className="text-xs text-muted leading-relaxed line-clamp-3">
                      {project.overview}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.deliverables.map((del, index) => (
                        <span
                          key={index}
                          className="text-[9px] font-medium bg-accent-custom text-muted border border-border px-2 py-0.5 rounded"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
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
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 space-y-4"
          >
            <p className="text-muted text-sm">
              No projects found matching your search.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-xs font-bold text-primary underline"
            >
              Reset Search & Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
