"use client";

import React from "react";
import Link from "next/link";
import { Award, Briefcase, GraduationCap, Heart, Laptop } from "lucide-react";

export default function AboutPage() {
  const skills = [
    { name: "Branding & Visual Identity", percentage: "95%" },
    { name: "Logo & Icon Design", percentage: "98%" },
    { name: "Motion Graphics & VFX", percentage: "90%" },
    { name: "Broadcasting & Sports Overlays", percentage: "92%" },
    { name: "Government Campaigns", percentage: "96%" },
    { name: "UI/UX & Mobile App Design", percentage: "88%" },
    { name: "3D Modeling & Rendering", percentage: "85%" },
    { name: "AI Video & Image Creation", percentage: "94%" }
  ];

  const softwareCategories = [
    {
      title: "Design & Creative Software",
      items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "CorelDRAW", "Canva"]
    },
    {
      title: "Motion Graphics & Video",
      items: ["Adobe After Effects", "Adobe Premiere Pro", "Adobe Media Encoder"]
    },
    {
      title: "3D & Visualization",
      items: ["Blender", "Antigravity", "Cinema 4D"]
    },
    {
      title: "UI/UX & Web Design",
      items: ["Figma", "Adobe XD", "WordPress", "Framer"]
    },
    {
      title: "Broadcasting & Live Production",
      items: ["OBS Studio", "StreamYard", "vMix"]
    },
    {
      title: "AI & Automation",
      items: ["ChatGPT", "Midjourney", "Adobe Firefly", "Leonardo AI", "n8n"]
    },
    {
      title: "Productivity & Collaboration",
      items: ["Google Workspace", "Microsoft Office", "Meta Business Suite", "Trello", "Notion"]
    }
  ];

  const timeline = [
    {
      year: "Apr 2021 - Present",
      role: "Lead Designer",
      company: "Urban ChanakyaA (Full-time)",
      description: "Directing and executing brand design systems, user interface layouts, and visual effects to build high-impact communication packages and campaigns."
    },
    {
      year: "Jan 2017 - Present",
      role: "IT Secretary",
      company: "ALL ASSAM KARATE ASSOCIATION (Freelance)",
      description: "Overseeing social media presence, event branding, and marketing visual design. Crafting dynamic graphics to support association events and digital outreach."
    },
    {
      year: "Jun 2020 - Jun 2022",
      role: "Designer",
      company: "Unbound Digital LLP (Full-time)",
      description: "Created motion graphics, digital campaign layouts, and multi-platform visual assets, collaborating on high-performing design operations."
    },
    {
      year: "Jun 2019 - Apr 2020",
      role: "Graphic Designer",
      company: "MyGov Manipur (Full-time)",
      description: "Designed public awareness materials, infographic packages, and multi-channel design strategies for MyGov Manipur and IT Manipur initiatives."
    }
  ];

  const milestones = [
    { title: "2.5M+ Reach Campaign", desc: "Designed the cyber-crime safety visuals for Assam Police, which achieved viral outreach." },
    { title: "National Sports Graphics", desc: "Created stadium LED visuals for Durand Cup tournament, broadcast to millions of TV households." },
    { title: "Crest Identity Adoption", desc: "Designed the official identity adopted across government administrative systems of BTR." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 md:space-y-24 lg:space-y-32">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <span className="w-8 h-[1px] bg-primary" />
            <span>Behind The Screen</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
            Who is Barun Bordoloi?
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            I am a multidisciplinary designer and creative consultant based in Assam, India. With over 7 years of hands-on experience, my work spans branding, logo motion graphics, public communications, live sports broadcasting graphics, UI/UX, and generative AI.
          </p>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            I help modern businesses, government bodies, and organizations build memorable identities. I believe that design is not just about making things look good, but about structuring information in a way that establishes trust, simplifies actions, and tells a compelling story.
          </p>
          <div className="p-4 bg-surface rounded-xl border border-border space-y-2">
            <span className="text-[10px] uppercase font-bold text-primary tracking-wider">Technical Stack</span>
            <p className="text-xs sm:text-sm text-foreground font-semibold leading-relaxed">
              Adobe Creative Suite (Photoshop, Illustrator, InDesign, After Effects, Premiere Pro), Figma, Blender, Antigravity, Canva, WordPress, OBS Studio, AI Creative Tools, and Workflow Automation Platforms.
            </p>
          </div>
          <div className="flex items-center space-x-6 pt-4 border-t border-border">
            <div>
              <span className="block text-2xl font-extrabold text-primary font-heading">7+</span>
              <span className="text-[10px] uppercase text-muted tracking-wider">Years Exp</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <span className="block text-2xl font-extrabold text-primary font-heading">500+</span>
              <span className="text-[10px] uppercase text-muted tracking-wider">Projects</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <span className="block text-2xl font-extrabold text-primary font-heading">Assam</span>
              <span className="text-[10px] uppercase text-muted tracking-wider">Location</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex items-center justify-center p-8">
          {/* Decorative frame simulating premium photo placeholder */}
          <div className="w-full aspect-[4/5] glass-card rounded-2xl border border-border/80 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-80" />
            <div className="z-10 space-y-4">
              <span className="text-sm font-bold tracking-widest text-primary uppercase block">
                Creative Director
              </span>
              <h3 className="font-heading font-black text-2xl">Barun Bordoloi</h3>
              <p className="text-xs text-muted max-w-[250px] mx-auto leading-relaxed">
                &quot;Design should act as an invisible guide, leading the user to actions while establishing brand prestige.&quot;
              </p>
              <div className="pt-4 flex justify-center">
                <Link
                  href="/contact"
                  className="px-6 py-2.5 bg-primary text-black font-bold text-xs rounded-full uppercase tracking-wider transition-all hover:bg-primary-hover"
                >
                  Work With Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-border">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider justify-center">
            <Heart size={14} className="fill-primary" />
            <span>Creative Philosophy</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight">
            Building with Precision, Motion & Intelligent Systems
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            I don&apos;t build generic templates. In a digital environment where attention spans are measured in seconds, static designs fail. I integrate <strong>rhythm, motion dynamics, and clean grids</strong> into every layout. By combining visual craft with modern AI tooling (Midjourney, Stable Diffusion, Luma), I deliver fast assets that maintain the highest artistic standards.
          </p>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <Briefcase size={12} />
            <span>Career Path</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional Timeline
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative border-l border-border pl-6 sm:pl-8 space-y-12">
          {timeline.map((item, idx) => (
            <div key={idx} className="relative">
              {/* Bullet circle */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-background" />
              <div className="space-y-2">
                <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                  {item.year}
                </span>
                <h3 className="font-heading font-bold text-lg text-foreground">
                  {item.role}
                </h3>
                <h4 className="text-xs font-semibold text-muted">
                  {item.company}
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Core Skills */}
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <GraduationCap size={14} />
            <span>Core Competencies</span>
          </div>
          <h2 className="font-heading text-3xl font-extrabold">Creative Skillset</h2>
          <div className="space-y-4">
            {skills.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>{skill.name}</span>
                  <span className="text-primary">{skill.percentage}</span>
                </div>
                <div className="w-full h-1 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: skill.percentage }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Software Tooling */}
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <Laptop size={14} />
            <span>Digital Stack</span>
          </div>
          <h2 className="font-heading text-3xl font-extrabold">Software Expertise</h2>
          <p className="text-xs text-muted leading-relaxed">
            Proficient in the industry&apos;s leading design, editing, 3D modeling, and generative AI programs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {softwareCategories.map((category, idx) => (
              <div
                key={idx}
                className="border border-border bg-surface p-4 rounded-xl flex flex-col justify-between"
              >
                <span className="font-bold text-sm text-primary border-b border-border pb-1.5 mb-2 block uppercase tracking-wider">
                  {category.title}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item, swIdx) => (
                    <span
                      key={swIdx}
                      className="px-2 py-1 bg-background text-[11px] font-medium rounded border border-border text-foreground/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Milestones */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <Award size={14} />
            <span>Achievements</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
            Key Career Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-border hover:border-primary/20 transition-all text-center space-y-4"
            >
              <h3 className="font-heading font-black text-lg text-primary">{m.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
