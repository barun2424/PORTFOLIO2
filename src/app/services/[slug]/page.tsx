import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageSquare, Check, HelpCircle } from "lucide-react";
import servicesData from "@/data/services.json";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hi Barun, I am interested in your service: "${service.title}" and would like to request a consultation and discuss pricing/timeline details.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Back button */}
      <div>
        <Link
          href="/services"
          className="inline-flex items-center space-x-2 text-xs font-bold text-muted hover:text-primary uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Services</span>
        </Link>
      </div>

      {/* Main Intro Hero */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-border relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="space-y-6 max-w-2xl">
          <span className="inline-block text-[10px] font-bold tracking-widest uppercase bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
            {service.price}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-black tracking-tight leading-none text-foreground">
            {service.title}
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="border border-border bg-surface p-6 sm:p-8 rounded-2xl text-center space-y-6 lg:min-w-[320px] shrink-0">
          <div>
            <span className="block text-xs uppercase tracking-widest text-muted font-bold mb-1">
              Pricing Structure
            </span>
            <span className="text-3xl font-heading font-extrabold text-primary">
              {service.price}
            </span>
            <p className="text-[10px] text-muted mt-2 max-w-[220px] mx-auto">
              {service.priceDetail}
            </p>
          </div>

          <a
            href={`https://wa.me/917002339624?text=${whatsappMessage}`}
            target="_blank"
            className="w-full flex items-center justify-center space-x-2 py-4 bg-primary hover:bg-primary-hover text-black text-xs font-bold tracking-widest rounded-xl transition-all glow-primary uppercase"
          >
            <MessageSquare size={14} />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Deliverables & Process */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Deliverables Checklist */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-heading text-2xl font-bold border-b border-border pb-3">
            What You Receive
          </h3>
          <ul className="space-y-4">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-muted leading-relaxed">
                <div className="p-1 rounded-full bg-primary/10 text-primary mt-0.5">
                  <Check size={12} className="stroke-[3]" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Process Phases */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-heading text-2xl font-bold border-b border-border pb-3">
            Implementation Workflow
          </h3>
          <div className="relative pl-6 border-l border-border/80 space-y-8">
            {service.process.map((step, idx) => (
              <div key={idx} className="relative space-y-1.5">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                  <span className="text-[7px] font-bold text-primary">{idx + 1}</span>
                </div>
                <h4 className="font-heading font-bold text-base text-foreground">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      {service.faq && service.faq.length > 0 && (
        <section className="space-y-8 border-t border-border pt-12">
          <div className="text-center space-y-3">
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-muted">
              Common inquiries regarding workflow, deliverables, and service scopes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {service.faq.map((item, idx) => (
              <div
                key={idx}
                className="border border-border p-5 rounded-2xl bg-surface/30 space-y-3"
              >
                <div className="flex items-start space-x-2.5">
                  <HelpCircle size={16} className="text-primary mt-0.5 shrink-0" />
                  <h4 className="font-heading font-bold text-sm text-foreground">
                    {item.question}
                  </h4>
                </div>
                <p className="text-xs text-muted leading-relaxed pl-6">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom redirection banner */}
      <section className="border border-border bg-surface/50 rounded-2xl p-8 text-center space-y-4 max-w-4xl mx-auto">
        <h3 className="font-heading font-bold text-lg">
          Not sure if this service matches your needs?
        </h3>
        <p className="text-xs text-muted">
          Book a direct Google Meet strategy call or WhatsApp query consultation to discuss custom requirements.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/book-consultation"
            className="px-6 py-2.5 bg-accent-custom hover:bg-surface border border-border text-foreground text-xs font-bold rounded-md uppercase tracking-wider transition-all"
          >
            Book Strategy Call
          </Link>
          <a
            href={`https://wa.me/917002339624?text=${whatsappMessage}`}
            target="_blank"
            className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-md uppercase tracking-wider transition-all shadow-md glow-primary"
          >
            Direct WhatsApp Inquiry
          </a>
        </div>
      </section>
    </div>
  );
}
