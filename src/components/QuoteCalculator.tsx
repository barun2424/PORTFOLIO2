"use client";

import React, { useState } from "react";
import { Calculator, MessageSquare } from "lucide-react";

interface ServiceOption {
  name: string;
  basePrice: number;
  category: string;
}

const services: ServiceOption[] = [
  { name: "Logo Design", basePrice: 3000, category: "Branding" },
  { name: "Logo Motion Design", basePrice: 3000, category: "Motion Graphics" },
  { name: "Visual Identity Package", basePrice: 5000, category: "Branding" },
  { name: "Illustration / Poster Design", basePrice: 3000, category: "Design" },
  { name: "Social Media Branding", basePrice: 5000, category: "Social Media" },
  { name: "Video Editing", basePrice: 3000, category: "Motion Graphics" },
  { name: "Motion Graphics", basePrice: 3000, category: "Motion Graphics" },
  { name: "Broadcasting AV Content", basePrice: 3000, category: "Broadcasting" },
  { name: "3D Render / Visualization", basePrice: 5000, category: "3D Services" },
  { name: "3D Character Design", basePrice: 10000, category: "3D Services" },
  { name: "AR Filter Development", basePrice: 5000, category: "3D Services" },
  { name: "Event Branding", basePrice: 10000, category: "Event Branding" },
  { name: "Store Branding", basePrice: 10000, category: "Branding" },
  { name: "AI Video / Image Generation", basePrice: 3000, category: "AI Services" },
  { name: "Landing Page Design", basePrice: 5000, category: "Web Design" },
  { name: "Portfolio Website Development", basePrice: 8000, category: "Web Design" },
  { name: "Business Website Development", basePrice: 15000, category: "Web Design" },
  { name: "UI/UX Design", basePrice: 10000, category: "Web Design" },
  { name: "Mobile App Design", basePrice: 12000, category: "Web Design" },
  { name: "Creative Consultation", basePrice: 3000, category: "Consultation" }
];

const complexities = [
  { name: "Basic", multiplier: 0.85, label: "Simple, templated design" },
  { name: "Standard", multiplier: 1.0, label: "Custom tailored layout" },
  { name: "Premium", multiplier: 1.4, label: "High-end bespoke system" }
];

const timelines = [
  { name: "Flexible (4+ weeks)", multiplier: 0.9, label: "-10% off" },
  { name: "Standard (2-3 weeks)", multiplier: 1.0, label: "No modification" },
  { name: "Rush (1 week)", multiplier: 1.3, label: "+30% rush charge" }
];

export default function QuoteCalculator() {
  const [selectedService, setSelectedService] = useState<string>(services[0].name);
  const [quantity, setQuantity] = useState<number>(1);
  const [complexity, setComplexity] = useState<string>("Standard");
  const [timeline, setTimeline] = useState<string>("Standard");

  // Calculate budget dynamically during rendering
  const estimatedBudget = React.useMemo(() => {
    const serviceObj = services.find((s) => s.name === selectedService);
    if (!serviceObj) return 0;

    let base = serviceObj.basePrice * quantity;

    // Apply complexity multiplier
    const compObj = complexities.find((c) => c.name === complexity);
    if (compObj) base *= compObj.multiplier;

    // Apply timeline multiplier
    const timeObj = timelines.find((t) => t.name === timeline);
    if (timeObj) base *= timeObj.multiplier;

    return Math.round(base);
  }, [selectedService, quantity, complexity, timeline]);

  const handleSendToWhatsApp = async () => {
    // Log the lead in the background
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "Calculator Prospect",
          email: "N/A",
          phone: "N/A",
          service: selectedService,
          message: `Generated estimate details:
- Quantity: ${quantity}
- Complexity: ${complexity}
- Timeline: ${timeline}
- Estimated Budget: ₹${estimatedBudget.toLocaleString("en-IN")}`,
          details: {
            service: selectedService,
            quantity: quantity,
            complexity: complexity,
            timeline: timeline,
            budget: `₹${estimatedBudget.toLocaleString("en-IN")}`
          }
        })
      });
    } catch (error) {
      console.error("Error logging calculator lead:", error);
    }

    const message = `Hi Barun, I generated a quote estimate using your website calculator:
- *Service:* ${selectedService}
- *Quantity:* ${quantity}
- *Complexity:* ${complexity}
- *Timeline:* ${timeline}
- *Estimated Budget:* ₹${estimatedBudget.toLocaleString("en-IN")}

I would like to get a final confirmation quote and discuss the project details!`;

    window.open(`https://wa.me/917002339624?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto border border-border">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-lg text-primary">
          <Calculator size={24} />
        </div>
        <div>
          <h3 className="font-heading font-bold text-xl text-foreground">
            Creative Budget Estimator
          </h3>
          <p className="text-xs text-muted">
            Configure your project parameters for an instant estimate.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Options Column */}
        <div className="space-y-5">
          {/* Service Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
              Select Service
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
            >
              {services.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name} (from ₹{s.basePrice.toLocaleString("en-IN")})
                </option>
              ))}
            </select>
          </div>

          {/* Quantity Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted">
                Quantity / Assets Count
              </label>
              <span className="text-sm font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                {quantity}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
            />
          </div>

          {/* Complexity Options */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
              Complexity Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {complexities.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setComplexity(c.name)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all text-center ${
                    complexity === c.name
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-muted text-foreground/80"
                  }`}
                >
                  <span className="block font-bold">{c.name}</span>
                  <span className="block text-[8px] opacity-75 mt-0.5">{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Options */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
              Delivery Schedule
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timelines.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setTimeline(t.name)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all text-center ${
                    timeline === t.name
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-muted text-foreground/80"
                  }`}
                >
                  <span className="block font-bold truncate">{t.name.split(" ")[0]}</span>
                  <span className="block text-[8px] opacity-75 mt-0.5">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Column */}
        <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-6">
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Estimate Summary
            </h4>
            <div className="space-y-2 text-sm text-foreground/95">
              <div className="flex justify-between">
                <span className="text-muted">Selected Service:</span>
                <span className="font-semibold">{selectedService}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Quantity:</span>
                <span className="font-semibold">{quantity} units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Complexity:</span>
                <span className="font-semibold">{complexity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Timeline Rate:</span>
                <span className="font-semibold">{timeline.split(" ")[0]}</span>
              </div>
            </div>

            <div className="bg-background/80 border border-border p-4 rounded-xl text-center mt-6">
              <span className="block text-xs uppercase tracking-widest text-muted mb-1 font-bold">
                Estimated Budget
              </span>
              <span className="text-3xl font-heading font-extrabold text-primary text-glow-primary">
                ₹{estimatedBudget.toLocaleString("en-IN")}
              </span>
              <span className="block text-[10px] text-muted mt-2">
                *GST/Taxes may apply. Custom details will alter this estimate.
              </span>
            </div>
          </div>

          <div className="mt-6 md:mt-0">
            <button
              onClick={handleSendToWhatsApp}
              className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl font-bold text-sm bg-primary hover:bg-primary-hover text-black transition-all glow-primary glow-primary-hover uppercase"
            >
              <MessageSquare size={16} />
              <span>Get Quote on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
