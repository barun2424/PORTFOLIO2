"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageSquare, Send, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppQuote = () => {
    const text = encodeURIComponent(
      "Hi Barun, I visited your website and would like to get a quote for a creative project."
    );
    window.open(`https://wa.me/917002339624?text=${text}`, "_blank");
  };

  return (
    <footer className="bg-surface border-t border-border mt-auto pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-border">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="relative w-[23px] h-[40px] flex items-center justify-center shrink-0">
                <Image
                  src="/logo-mine-barun.png"
                  alt="Barun Bordoloi Logo"
                  width={23}
                  height={40}
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col justify-center leading-none">
                <span className="font-heading text-[13px] sm:text-[14px] font-black tracking-wider text-foreground group-hover:text-primary transition-colors duration-300 leading-[1.1] uppercase">
                  BARUN
                </span>
                <span className="font-heading text-[13px] sm:text-[14px] font-black tracking-wider text-foreground group-hover:text-primary transition-colors duration-300 leading-[1.1] uppercase">
                  BORDOLOI
                </span>
                <span className="text-[7px] sm:text-[8px] text-muted tracking-[0.25em] font-sans mt-[3px] leading-none uppercase shrink-0">
                  CREATIVE STUDIO
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Helping businesses, government bodies, sports associations, and creators build powerful brands through elite design, AI, broadcasting, and immersive digital products.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              <Link
                href="https://wa.me/917002339624"
                target="_blank"
                className="p-2.5 rounded-full bg-accent-custom hover:bg-primary text-foreground hover:text-black transition-all"
                aria-label="WhatsApp"
              >
                <MessageSquare size={18} />
              </Link>
              <Link
                href="https://www.instagram.com/kidwithart/"
                target="_blank"
                className="p-2.5 rounded-full bg-accent-custom hover:bg-primary text-foreground hover:text-black transition-all flex items-center justify-center"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
              </Link>
              <Link
                href="https://www.behance.net/barunbordoloi"
                target="_blank"
                className="p-2.5 rounded-full bg-accent-custom hover:bg-primary text-foreground hover:text-black transition-all"
                aria-label="Behance"
              >
                <span className="font-bold text-[14px]">Bē</span>
              </Link>
              <Link
                href="https://www.linkedin.com/in/barun-bordoloi-0b072a17a/"
                target="_blank"
                className="p-2.5 rounded-full bg-accent-custom hover:bg-primary text-foreground hover:text-black transition-all flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-foreground uppercase mb-6">
              Studio Menu
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services" className="text-muted hover:text-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-muted hover:text-primary transition-colors">
                  Creative Portfolio
                </Link>
              </li>
              <li>
                <Link href="/3d-printing" className="text-muted hover:text-primary transition-colors font-semibold">
                  3D Printing & Prototyping
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-muted hover:text-primary transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted hover:text-primary transition-colors">
                  Service Rates & Estimator
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted hover:text-primary transition-colors">
                  Knowledge Hub / Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-primary transition-colors">
                  About Barun
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest text-foreground uppercase mb-6">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="text-primary mt-0.5 shrink-0" size={16} />
                <span className="text-muted">Assam, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-primary shrink-0" size={16} />
                <a href="tel:+917002339624" className="text-muted hover:text-primary transition-colors">
                  +91 7002339624
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-primary shrink-0" size={16} />
                <a
                  href="mailto:barunbordoloi40@gmail.com"
                  className="text-muted hover:text-primary transition-colors"
                >
                  barunbordoloi40@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Instant Estimation CTA */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold tracking-widest text-foreground uppercase">
              Launch Your Brand
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Ready to create something premium? Use our estimator tool to calculate dynamic quotes and send them to WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWhatsAppQuote}
                className="flex items-center justify-center space-x-2 px-5 py-3 text-xs font-bold tracking-wider text-black bg-primary hover:bg-primary-hover rounded-md transition-all glow-primary uppercase"
              >
                <span>Quick Quote</span>
                <Send size={12} />
              </button>
              <Link
                href="/book-consultation"
                className="flex items-center justify-center space-x-1 px-5 py-3 text-xs font-bold tracking-wider text-foreground hover:text-primary border border-border hover:border-primary rounded-md transition-all uppercase"
              >
                <span>Book Call</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-muted">
          <p>© {currentYear} Barun Bordoloi. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
