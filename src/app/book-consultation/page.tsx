"use client";

import React, { useState } from "react";
import { Calendar, Video, Clock, MessageSquare, CheckCircle2, ChevronRight } from "lucide-react";

interface ConsultationType {
  title: string;
  duration: string;
  type: string;
  description: string;
  cost: string;
}

export default function BookConsultationPage() {
  const [selectedType, setSelectedType] = useState<string>("Discovery Call");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [booked, setBooked] = useState<boolean>(false);
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");

  const consultationTypes: ConsultationType[] = [
    {
      title: "Discovery Call",
      duration: "15-20 Mins",
      type: "Google Meet / Phone",
      description: "A quick introductory call to discuss your creative project parameters and see if our studio aligns with your timelines.",
      cost: "Free"
    },
    {
      title: "Strategy Session",
      duration: "1 Hour",
      type: "Google Meet Video Call",
      description: "A detailed design strategy session analyzing your target assets, competitors, and creating a detailed roadmap proposal.",
      cost: "₹3,000"
    },
    {
      title: "Branding Consultation",
      duration: "1 Hour",
      type: "Google Meet Video Call",
      description: "Deep dive audit into your current logo, visual guidelines, website UI, and planning an overhaul schedule.",
      cost: "₹3,000"
    }
  ];

  const timeSlots = [
    "10:00 AM - 10:30 AM",
    "11:30 AM - 12:00 PM",
    "02:00 PM - 02:30 PM",
    "03:30 PM - 04:00 PM",
    "05:00 PM - 05:30 PM"
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !selectedDate || !selectedTimeSlot) return;
    setBooked(true);
  };

  const handleWhatsAppConfirmation = () => {
    const text = `Hi Barun, I scheduled a consultation request via your website:
- *Type:* ${selectedType}
- *Client:* ${clientName}
- *Date:* ${selectedDate}
- *Time Slot:* ${selectedTimeSlot}
- *Email:* ${clientEmail}

Please confirm if this slot is available. Thank you!`;

    window.open(`https://wa.me/917002339624?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
          <Calendar size={12} className="text-primary" />
          <span>Strategy Schedulers</span>
          <Calendar size={12} className="text-primary" />
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight">
          Book Consultation
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
          Schedule a direct video call meeting to align on project scopes, logo systems, and visual guidelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Call Options */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-heading font-bold text-lg text-foreground">
            1. Select Session Type
          </h3>
          <div className="space-y-4">
            {consultationTypes.map((item) => (
              <button
                key={item.title}
                onClick={() => setSelectedType(item.title)}
                className={`w-full text-left p-5 rounded-2xl border transition-all flex flex-col space-y-3 ${
                  selectedType === item.title
                    ? "border-primary bg-primary/5 text-foreground"
                    : "border-border hover:border-muted bg-surface/40"
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <h4 className="font-heading font-bold text-base">{item.title}</h4>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                    {item.cost}
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-4 items-center text-[10px] text-muted border-t border-border/40 pt-2 w-full">
                  <span className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{item.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Video size={12} />
                    <span>{item.type}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Custom Scheduler */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border">
            {booked ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="mx-auto text-primary animate-bounce" size={48} />
                <h3 className="font-heading font-bold text-2xl text-foreground">
                  Consultation Request Cached!
                </h3>
                <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed">
                  We have cataloged your booking details for <strong>{selectedDate}</strong> at <strong>{selectedTimeSlot}</strong>. Forward this request to Barun on WhatsApp to instantly confirm the calendar meeting invite!
                </p>
                <div className="pt-4 flex justify-center space-x-3">
                  <button
                    onClick={handleWhatsAppConfirmation}
                    className="flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-lg uppercase tracking-wider transition-all glow-primary"
                  >
                    <MessageSquare size={14} />
                    <span>Confirm on WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setBooked(false);
                      setSelectedDate("");
                      setSelectedTimeSlot("");
                      setClientName("");
                      setClientEmail("");
                    }}
                    className="px-6 py-3 border border-border text-foreground hover:bg-surface text-xs font-bold rounded-lg uppercase tracking-wider transition-all"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <h3 className="font-heading font-bold text-lg text-foreground mb-4">
                  2. Choose Date & Time
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Choose Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Available Time Slots *
                    </label>
                    <select
                      required
                      value={selectedTimeSlot}
                      onChange={(e) => setSelectedTimeSlot(e.target.value)}
                      className="w-full bg-background border border-border text-foreground text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">-- Select Time Slot --</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 py-4 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-xl uppercase tracking-widest transition-all glow-primary"
                >
                  <span>Book Consultation Call</span>
                  <ChevronRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Grid */}
      <section className="space-y-8 border-t border-border pt-12">
        <h3 className="font-heading text-2xl font-bold text-center">
          Consultation FAQs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="border border-border p-5 rounded-xl space-y-2">
            <h4 className="font-heading font-bold text-sm text-foreground">Is the Discovery call really free?</h4>
            <p className="text-xs text-muted leading-relaxed">
              Yes, the discovery call is a 15-20 min chat to outline requirements and see if we can collaborate. No design audits or strategy work is done on this call.
            </p>
          </div>
          <div className="border border-border p-5 rounded-xl space-y-2">
            <h4 className="font-heading font-bold text-sm text-foreground">How do I access the Google Meet call?</h4>
            <p className="text-xs text-muted leading-relaxed">
              Once you submit the slot and confirm on WhatsApp, Barun will generate a calendar invitation link containing the direct Google Meet URL.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
