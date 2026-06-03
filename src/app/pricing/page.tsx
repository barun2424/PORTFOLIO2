"use client";

import React from "react";
import QuoteCalculator from "@/components/QuoteCalculator";
import { CreditCard, DollarSign, ShieldCheck, Zap } from "lucide-react";

export default function PricingPage() {
  const priceCategories = [
    {
      title: "Branding & Identity",
      items: [
        { name: "Logo Design", price: "₹3,000" },
        { name: "Logo Motion Design", price: "₹3,000" },
        { name: "Visual Identity Package", price: "₹5,000" },
        { name: "Visiting Cards Design", price: "₹3,000" },
        { name: "Store Branding Design", price: "₹10,000 - ₹15,000" }
      ]
    },
    {
      title: "Digital Design & UI/UX",
      items: [
        { name: "Illustration & Art", price: "₹3,000" },
        { name: "Infographics Design", price: "₹3,000" },
        { name: "Poster / Banner Design", price: "₹3,000" },
        { name: "Landing Page UI (Figma)", price: "Starting ₹5,000" },
        { name: "UI/UX App/Web Layout", price: "Starting ₹10,000" }
      ]
    },
    {
      title: "Web & Mobile Development",
      items: [
        { name: "Portfolio / Agency Website", price: "Starting ₹8,000" },
        { name: "Business Website Setup", price: "Starting ₹15,000" },
        { name: "Mobile App Development Handoff", price: "Starting ₹12,000" }
      ]
    },
    {
      title: "Motion & Media",
      items: [
        { name: "Video Editing", price: "₹3,000" },
        { name: "Motion Graphics Clip", price: "₹3,000" },
        { name: "Broadcasting AV Content", price: "₹3,000" },
        { name: "Sports AV Branding", price: "₹10,000" }
      ]
    },
    {
      title: "AI & 3D Tech Modules",
      items: [
        { name: "AI Video Generation", price: "Starting ₹3,000" },
        { name: "AI Image Generation", price: "Starting ₹3,000" },
        { name: "AI Content Setup", price: "Starting ₹3,000" },
        { name: "3D Render / Product Shot", price: "₹5,000" },
        { name: "3D Character Mesh", price: "₹10,000" },
        { name: "Spark AR Lenses / Filters", price: "₹5,000" }
      ]
    },
    {
      title: "Consultation & Event",
      items: [
        { name: "Creative Consultation Call", price: "₹3,000 / hour" },
        { name: "Event Branding Package", price: "₹10,000 - ₹15,000" }
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <CreditCard size={12} className="text-primary" />
          <span>Transparent Rates</span>
          <CreditCard size={12} className="text-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Pricing System
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          High-end visuals with clear, flat-rate pricing structures. Use our interactive estimator to customize parameters.
        </p>
      </div>

      {/* Quote Calculator Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Interactive Calculator</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">Dynamic Project Estimator</h2>
        </div>
        <QuoteCalculator />
      </section>

      {/* Flat Rates Grid */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Rate Sheets</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">Standard Service Tariffs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {priceCategories.map((category, idx) => (
            <div
              key={idx}
              className="border border-border bg-surface p-6 sm:p-8 rounded-2xl space-y-6"
            >
              <h3 className="font-heading font-bold text-lg text-primary border-b border-border pb-3">
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex justify-between items-center text-xs">
                    <span className="text-foreground/90 font-medium">{item.name}</span>
                    <span className="font-bold text-primary bg-primary/5 border border-primary/10 px-2 py-0.5 rounded">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Guarantees */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto border-t border-border pt-16">
        <div className="flex space-x-3 items-start">
          <ShieldCheck className="text-primary mt-0.5 shrink-0" size={18} />
          <div className="space-y-1">
            <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">Copyright Transfer</h4>
            <p className="text-[11px] text-muted leading-relaxed">
              Upon final milestone settlements, full logo copyrights and vector files are handed over with absolute ownership.
            </p>
          </div>
        </div>
        <div className="flex space-x-3 items-start">
          <Zap className="text-primary mt-0.5 shrink-0" size={18} />
          <div className="space-y-1">
            <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">Rapid Prototypes</h4>
            <p className="text-[11px] text-muted leading-relaxed">
              First wireframes and static concept sheets are usually generated in 3-5 working days for direct reviews in Figma.
            </p>
          </div>
        </div>
        <div className="flex space-x-3 items-start">
          <DollarSign className="text-primary mt-0.5 shrink-0" size={18} />
          <div className="space-y-1">
            <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">Milestone Billing</h4>
            <p className="text-[11px] text-muted leading-relaxed">
              All projects start with a 50% retainer advance, with remaining balances split into deliverable review phases.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
