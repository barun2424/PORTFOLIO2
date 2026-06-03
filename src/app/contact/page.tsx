"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Branding",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const services = [
    "Branding & Identity",
    "Logo Design",
    "Logo Motion Design",
    "Website Design",
    "UI/UX Design",
    "Motion Graphics",
    "AI Video/Image Generation",
    "Broadcasting & Media Production",
    "3D Rendering / Modeling",
    "AR Filters Development",
    "Event/Store Branding",
    "Creative Consultation"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message
        })
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error saving lead:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    const text = `Hi Barun, I would like to inquire about your services:
- *Name:* ${formData.name || "N/A"}
- *Service interest:* ${formData.service}
- *Phone:* ${formData.phone || "N/A"}
- *Message:* ${formData.message || "N/A"}`;

    window.open(`https://wa.me/917002339624?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <span className="w-8 h-[1px] bg-primary" />
          <span>Inquire Today</span>
          <span className="w-8 h-[1px] bg-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Connect With Us
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Ready to launch a new visual campaign or refine your brand systems? Fill out the details or send a direct inquiry on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info Column */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border space-y-6">
            <h3 className="font-heading font-bold text-lg text-foreground">
              Studio Details
            </h3>
            
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4">
                <MapPin className="text-primary mt-1 shrink-0" size={18} />
                <div>
                  <span className="block text-[10px] text-muted uppercase tracking-wider">Location</span>
                  <span className="font-semibold text-foreground">Assam, India</span>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Phone className="text-primary mt-1 shrink-0" size={18} />
                <div>
                  <span className="block text-[10px] text-muted uppercase tracking-wider">Phone / WhatsApp</span>
                  <a href="tel:+917002339624" className="font-semibold text-foreground hover:text-primary transition-colors block">
                    +91 7002339624
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Mail className="text-primary mt-1 shrink-0" size={18} />
                <div>
                  <span className="block text-[10px] text-muted uppercase tracking-wider">Email</span>
                  <a href="mailto:barunbordoloi40@gmail.com" className="font-semibold text-foreground hover:text-primary transition-colors block">
                    barunbordoloi40@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Profiles */}
          <div className="border border-border bg-surface p-6 sm:p-8 rounded-2xl space-y-4">
            <h3 className="font-heading font-bold text-sm tracking-wider uppercase text-foreground">
              Creative Feeds
            </h3>
            <div className="space-y-3 text-xs">
              <a
                href="https://wa.me/917002339624"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>Direct WhatsApp Route</span>
                <span className="text-[10px] text-primary">Chat Live</span>
              </a>
              <a
                href="https://www.instagram.com/kidwithart/"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>Instagram Profile</span>
                <span className="text-[10px] text-primary">@kidwithart</span>
              </a>
              <a
                href="https://www.behance.net/barunbordoloi"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>Behance Portfolio</span>
                <span className="text-[10px] text-primary">barunbordoloi</span>
              </a>
              <a
                href="https://www.linkedin.com/in/barun-bordoloi-0b072a17a/"
                target="_blank"
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/20 transition-all text-muted hover:text-foreground"
              >
                <span>LinkedIn Network</span>
                <span className="text-[10px] text-primary">Barun Bordoloi</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-8">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="mx-auto text-primary" size={48} />
                <h3 className="font-heading font-bold text-2xl text-foreground">
                  Inquiry Details Cached!
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                  Thank you for submitting your project parameters. To receive an immediate response, you can forward these details directly to Barun on WhatsApp.
                </p>
                <div className="pt-4 flex justify-center space-x-3">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-lg uppercase tracking-wider transition-all glow-primary"
                  >
                    <MessageSquare size={14} />
                    <span>Forward to WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", service: "Branding", message: "" });
                    }}
                    className="px-6 py-3 border border-border text-foreground hover:bg-surface text-xs font-bold rounded-lg uppercase tracking-wider transition-all"
                  >
                    Submit New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3.5 focus:outline-none focus:border-primary transition-colors"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3.5 focus:outline-none focus:border-primary transition-colors"
                      placeholder="e.g. john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3.5 focus:outline-none focus:border-primary transition-colors"
                      placeholder="e.g. +91 99999 99999"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Select Service interest
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3.5 focus:outline-none focus:border-primary transition-colors"
                    >
                      {services.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                    Project Message / Description *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3.5 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Briefly describe your project requirements, target outputs, and timeline parameters..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-grow flex items-center justify-center space-x-2 py-4 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-xl uppercase tracking-widest transition-all glow-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={14} />
                    <span>{loading ? "Submitting Inquiry..." : "Submit Online Form"}</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleWhatsAppRedirect}
                    className="flex-grow flex items-center justify-center space-x-2 py-4 border border-primary/20 hover:border-primary text-primary hover:text-white bg-background hover:bg-primary/5 text-xs font-bold rounded-xl uppercase tracking-widest transition-all"
                  >
                    <MessageSquare size={14} />
                    <span>Send Via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
