"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "3D Printing", path: "/3d-printing" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-navbar py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="relative w-[23px] h-[40px] flex items-center justify-center shrink-0">
              <Image
                src="/logo-mine-barun.png"
                alt="Barun Bordoloi Logo"
                width={23}
                height={40}
                priority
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

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border hover:bg-surface text-foreground transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* CTA Button */}
            <Link
              href="/book-consultation"
              className="flex items-center space-x-1 px-4 py-2 text-xs font-bold tracking-widest text-black bg-primary hover:bg-primary-hover rounded-full transition-all duration-300 glow-primary-hover uppercase"
            >
              <span>Consultation</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile menu toggle & theme toggle */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border text-foreground transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-foreground hover:text-primary focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass-card border-t border-border animate-fadeIn">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={handleLinkClick}
                  className={`px-3 py-2.5 rounded-md text-base font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-foreground/90 hover:text-primary hover:bg-surface"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-border flex flex-col space-y-3">
              <Link
                href="/book-consultation"
                onClick={handleLinkClick}
                className="flex items-center justify-center space-x-1 w-full py-3 text-sm font-bold tracking-widest text-black bg-primary hover:bg-primary-hover rounded-md transition-all text-center uppercase"
              >
                <span>Book Consultation</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
