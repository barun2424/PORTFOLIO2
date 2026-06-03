"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Layers, Printer, Award, CheckCircle2, MessageSquare, Calculator, ShoppingBag, Package } from "lucide-react";

interface MaterialOption {
  name: string;
  pricePerGram: number;
  description: string;
}

interface Product3D {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  quantity: number;
  deliveryTime: string;
  image: string;
  material: string;
}

const materials: MaterialOption[] = [
  { name: "PLA Tough (FDM)", pricePerGram: 5, description: "Highly rigid, bio-degradable, ideal for visual concepts and prototyping." },
  { name: "PETG Durable (FDM)", pricePerGram: 7, description: "Excellent weather resistance and tensile strength, suitable for functional parts." },
  { name: "ABS Tough (FDM)", pricePerGram: 8, description: "High impact resistance and temperature tolerance, ideal for engineering cases." },
  { name: "TPU Flexible (FDM)", pricePerGram: 12, description: "Rubber-like flexibility and elasticity, perfect for gaskets and shock absorbers." },
  { name: "SLA Standard Resin", pricePerGram: 15, description: "Ultra-high detail and smooth surface finishes, perfect for miniatures & complex models." }
];

const resolutions = [
  { name: "Coarse (0.3mm)", multiplier: 0.8, label: "Fast draft print" },
  { name: "Standard (0.2mm)", multiplier: 1.0, label: "Balanced detail & speed" },
  { name: "Fine (0.12mm)", multiplier: 1.3, label: "Highly detailed surfaces" },
  { name: "Ultra-Resin (0.05mm)", multiplier: 1.6, label: "Stunning microscopic precision" }
];

const infills = [
  { name: "Light (15%)", multiplier: 0.9, label: "Visual models" },
  { name: "Functional (40%)", multiplier: 1.0, label: "Standard strength cases" },
  { name: "Heavy (80%)", multiplier: 1.3, label: "Heavy load stress parts" }
];

const postProcessings = [
  { name: "None (Raw Print)", addedCost: 0, label: "Supports removed" },
  { name: "Sanded & Primed", addedCost: 250, label: "Smoothed ready for paint" },
  { name: "Painted & Sealed", addedCost: 600, label: "Custom color & clear coat" }
];

export default function ThreeDPrintingPage() {
  const [products, setProducts] = useState<Product3D[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products3d");
        if (res.ok) {
          setProducts(await res.json());
        }
      } catch (err) {
        console.error("Error fetching 3D products:", err);
      } finally {
        setLoadingProducts(false);
      }
    }
    fetchProducts();
  }, []);

  // Calculator State
  const [selectedMaterial, setSelectedMaterial] = useState<string>(materials[0].name);
  const [estimatedWeight, setEstimatedWeight] = useState<number>(50); // in grams
  const [selectedResolution, setSelectedResolution] = useState<string>(resolutions[1].name);
  const [selectedInfill, setSelectedInfill] = useState<string>(infills[0].name);
  const [selectedPostProcessing, setSelectedPostProcessing] = useState<string>(postProcessings[0].name);
  const [quantity, setQuantity] = useState<number>(1);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Calculate pricing dynamically
  const estimatedCost = React.useMemo(() => {
    const material = materials.find((m) => m.name === selectedMaterial);
    if (!material) return 0;

    let base = material.pricePerGram * estimatedWeight;

    // Apply resolution multiplier
    const res = resolutions.find((r) => r.name === selectedResolution);
    if (res) base *= res.multiplier;

    // Apply infill multiplier
    const inf = infills.find((i) => i.name === selectedInfill);
    if (inf) base *= inf.multiplier;

    // Apply post processing costs
    const post = postProcessings.find((p) => p.name === selectedPostProcessing);
    if (post) base += post.addedCost;

    return Math.round(base * quantity);
  }, [selectedMaterial, estimatedWeight, selectedResolution, selectedInfill, selectedPostProcessing, quantity]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    try {
      const details = {
        material: selectedMaterial,
        weight: `${estimatedWeight}g`,
        resolution: selectedResolution,
        infill: selectedInfill,
        finish: selectedPostProcessing,
        quantity: quantity,
        priceEstimate: `₹${estimatedCost.toLocaleString("en-IN")}`
      };

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: "3D Printing & Prototyping",
          message: formData.message || `Client requested a 3D printing quote for ${selectedMaterial}.`,
          details
        })
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting lead:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    const message = `Hi Barun, I am interested in your 3D Printing services. Here is my estimate configuration:
- *Name:* ${formData.name || "N/A"}
- *Material:* ${selectedMaterial}
- *Weight:* ${estimatedWeight}g
- *Resolution:* ${selectedResolution}
- *Infill:* ${selectedInfill}
- *Finish:* ${selectedPostProcessing}
- *Quantity:* ${quantity}
- *Estimate Cost:* ₹${estimatedCost.toLocaleString("en-IN")}
- *Message:* ${formData.message || "N/A"}`;

    window.open(`https://wa.me/917002339624?text=${encodeURIComponent(message)}`, "_blank");
  };

  const samples = [
    {
      title: "Tactile Architecture Model",
      material: "SLA Standard Resin",
      desc: "Microscopic rendering of a multi-tiered apartment housing complex design showcasing structural overlays and pillars.",
      features: "0.05mm layer height, Smooth white resin finish",
      imageGrad: "from-emerald-500/20 via-neutral-900 to-black"
    },
    {
      title: "Functional Mechanical Gearbox",
      material: "PETG Durable",
      desc: "High stress mechanical gear prototypes built to withstand frictional heat and mechanical assembly tests.",
      features: "40% infill density, 0.2mm layer resolution",
      imageGrad: "from-blue-500/20 via-neutral-900 to-black"
    },
    {
      title: "Cyberpunk Prop Helmet Piece",
      material: "PLA Tough",
      desc: "Full-scale cosplay prop replica modeled in C4D, 3D printed, sanded, hand-painted, and finished with a clear glossy sealer.",
      features: "15% infill, custom post-process paint finish",
      imageGrad: "from-purple-500/20 via-neutral-900 to-black"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 md:space-y-24 lg:space-y-32">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <span className="w-8 h-[1px] bg-primary" />
            <span>Industrial Prototyping</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-black tracking-tight leading-none">
            3D Printing & <span className="text-primary text-glow-primary">Prototyping</span>
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Turn your 3D visualizations, Cinema 4D models, or Blender concepts into functional physical assets. We offer high-detail FDM and SLA resin prints, customized infills, and expert hand-painted post-processing directly from our studio in Assam.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center space-x-2 border border-border bg-surface px-4 py-2.5 rounded-full">
              <Printer size={16} className="text-primary" />
              <span className="text-xs font-semibold text-foreground/90">FDM & SLA Resin Rig</span>
            </div>
            <div className="flex items-center space-x-2 border border-border bg-surface px-4 py-2.5 rounded-full">
              <Layers size={16} className="text-primary" />
              <span className="text-xs font-semibold text-foreground/90">0.05mm Ultra Precision</span>
            </div>
            <div className="flex items-center space-x-2 border border-border bg-surface px-4 py-2.5 rounded-full">
              <Award size={16} className="text-primary" />
              <span className="text-xs font-semibold text-foreground/90">Post-processing Paint Finishing</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex items-center justify-center p-8">
          <div className="w-full aspect-[4/5] glass-card rounded-2xl border border-border flex flex-col justify-between p-8 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-80" />
            <div className="my-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto">
                <Printer size={30} />
              </div>
              <h3 className="font-heading font-black text-2xl">CAD to Reality</h3>
              <p className="text-xs text-muted max-w-[280px] mx-auto leading-relaxed">
                Send us your `.STL`, `.OBJ`, or source project designs for instant verification, structural analysis, and quick printing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
            Supported Materials
          </h2>
          <p className="text-xs text-muted max-w-md mx-auto">
            Choose the perfect material composition based on your mechanical strength and aesthetic requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((m, idx) => (
            <div
              key={idx}
              className="border border-border bg-surface/50 backdrop-blur-sm p-6 rounded-2xl hover:border-primary/20 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <h3 className="font-heading font-bold text-sm text-foreground">{m.name}</h3>
                <p className="text-xs text-muted leading-relaxed">{m.description}</p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-border/50">
                <span className="text-[10px] text-muted uppercase font-semibold">Studio Rate</span>
                <span className="text-sm font-bold text-primary">₹{m.pricePerGram} / gram</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cost Estimator & Request Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Estimator Configuration */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-border space-y-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 bg-primary/10 rounded-lg text-primary">
              <Calculator size={22} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-foreground">
                3D Printing Budget Calculator
              </h3>
              <p className="text-xs text-muted">
                Configure build settings to compute a real-time price estimate.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {/* Material dropdown */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Select Filament/Resin Type
              </label>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              >
                {materials.map((m) => (
                  <option key={m.name} value={m.name}>
                    {m.name} (₹{m.pricePerGram}/g)
                  </option>
                ))}
              </select>
            </div>

            {/* Weight Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted">
                  Model Estimated Weight (Grams)
                </label>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                  {estimatedWeight}g
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="5"
                value={estimatedWeight}
                onChange={(e) => setEstimatedWeight(parseInt(e.target.value))}
                className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
              />
              <span className="text-[10px] text-muted block mt-1">
                *PLA average miniatures are 15-40g. Heavy structural pieces range from 150-600g.
              </span>
            </div>

            {/* Layer Resolution */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Layer Precision Height
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {resolutions.map((r) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setSelectedResolution(r.name)}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all text-center ${
                      selectedResolution === r.name
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-muted text-foreground/80"
                    }`}
                  >
                    <span className="block font-bold">{r.name.split(" ")[0]}</span>
                    <span className="block text-[8px] opacity-75 mt-0.5">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Infill Density */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Internal Infill Structure Density
              </label>
              <div className="grid grid-cols-3 gap-2">
                {infills.map((i) => (
                  <button
                    key={i.name}
                    type="button"
                    onClick={() => setSelectedInfill(i.name)}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all text-center ${
                      selectedInfill === i.name
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-muted text-foreground/80"
                    }`}
                  >
                    <span className="block font-bold">{i.name}</span>
                    <span className="block text-[8px] opacity-75 mt-0.5">{i.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Post Processing finish */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Surface Finishing & Paints
              </label>
              <div className="grid grid-cols-3 gap-2">
                {postProcessings.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setSelectedPostProcessing(p.name)}
                    className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-all text-center ${
                      selectedPostProcessing === p.name
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-muted text-foreground/80"
                    }`}
                  >
                    <span className="block font-bold truncate">{p.name}</span>
                    <span className="block text-[8px] opacity-75 mt-0.5">
                      {p.addedCost > 0 ? `+₹${p.addedCost}` : "No extra fee"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted">
                  Print Quantity Count
                </label>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                  {quantity} units
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Pricing Estimator & Intake Form Submit */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface border border-border p-6 rounded-2xl text-center space-y-4">
            <span className="block text-[10px] uppercase tracking-widest text-muted font-bold">
              Project Estimate
            </span>
            <div className="text-4xl font-heading font-black text-primary text-glow-primary">
              ₹{estimatedCost.toLocaleString("en-IN")}
            </div>
            <div className="text-[10px] text-muted leading-relaxed">
              Includes supports removal and material consumption. Shipping calculated upon file verification.
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-border">
            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="mx-auto text-primary" size={36} />
                <h4 className="font-heading font-bold text-md text-foreground">
                  Intake Data Saved
                </h4>
                <p className="text-xs text-muted leading-relaxed">
                  Your print specifications have been sent to Barun. You can also forward the request to WhatsApp for instant confirmation.
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="w-full flex items-center justify-center space-x-1.5 py-3 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-xl uppercase tracking-wider transition-all glow-primary"
                  >
                    <MessageSquare size={13} />
                    <span>Send to WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="w-full py-3 border border-border text-foreground hover:bg-surface text-xs font-bold rounded-xl uppercase tracking-wider transition-all"
                  >
                    Calculate New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground mb-2">
                  Project Request Form
                </h4>

                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border text-foreground text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Full Name *"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border text-foreground text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Email Address *"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border text-foreground text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Phone / WhatsApp"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border text-foreground text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Provide link to CAD files or describe model parameters..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-primary hover:bg-primary-hover text-black text-xs font-bold rounded-xl uppercase tracking-widest transition-all glow-primary"
                >
                  {loading ? "Registering..." : "Submit Print Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3D Products Catalog */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider">
            <span className="w-8 h-[1px] bg-primary" />
            <span>Store Inventory</span>
            <span className="w-8 h-[1px] bg-primary" />
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
            Buy Premium 3D Printed Products
          </h2>
          <p className="text-xs text-muted max-w-md mx-auto">
            Order custom physical items fabricated directly from our Assam studio. Hand-finished and shipped to your location.
          </p>
        </div>

        {loadingProducts ? (
          <div className="py-12 text-center text-xs text-muted">
            Loading products catalog...
          </div>
        ) : products.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted border border-dashed border-border rounded-2xl max-w-md mx-auto">
            No products available for sale currently. Check back later!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const buyMessage = encodeURIComponent(
                `Hi Barun, I would like to purchase the 3D Printed Product:\n- *Item:* ${product.title}\n- *Material:* ${product.material}\n- *Price:* ₹${product.price.toLocaleString("en-IN")}\n\nPlease confirm availability and payment details!`
              );

              return (
                <div
                  key={product.id}
                  className="border border-border bg-surface/50 backdrop-blur-sm rounded-2xl overflow-hidden flex flex-col justify-between hover:border-primary/20 transition-all group"
                >
                  <Link
                    href={`/3d-printing/${product.slug}`}
                    className="block relative aspect-video bg-neutral-900 border-b border-border overflow-hidden flex items-center justify-center cursor-pointer"
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Package size={40} className="text-muted" />
                    )}
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[9px] font-bold text-primary border border-primary/20 uppercase">
                      {product.material}
                    </span>
                    {product.quantity <= 0 && (
                      <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                        <span className="px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded text-xs font-bold uppercase tracking-wider">
                          Out of Stock
                        </span>
                      </div>
                    )}
                  </Link>

                  <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-heading font-bold text-sm text-foreground hover:text-primary transition-colors">
                          <Link href={`/3d-printing/${product.slug}`}>
                            {product.title}
                          </Link>
                        </h3>
                        <span className="text-sm font-bold text-primary shrink-0">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed line-clamp-3">{product.description}</p>
                    </div>

                    <div className="space-y-4 pt-3 border-t border-border/50">
                      <div className="flex justify-between items-center text-[10px] text-muted">
                        <span className="flex items-center space-x-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${product.quantity > 0 ? "bg-emerald-500" : "bg-red-500"}`} />
                          <span>{product.quantity > 0 ? `${product.quantity} Available` : "Out of Stock"}</span>
                        </span>
                        <span>Delivered: <strong>{product.deliveryTime}</strong></span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/3d-printing/${product.slug}`}
                          className="w-full py-2.5 bg-surface hover:bg-neutral-800 border border-border text-foreground hover:border-muted text-center rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                        >
                          View Details
                        </Link>
                        <a
                          href={product.quantity > 0 ? `https://wa.me/917002339624?text=${buyMessage}` : "#"}
                          target={product.quantity > 0 ? "_blank" : undefined}
                          onClick={(e) => product.quantity <= 0 && e.preventDefault()}
                          className={`w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all text-center ${
                            product.quantity > 0
                              ? "bg-primary hover:bg-primary-hover text-black glow-primary shadow-sm"
                              : "bg-border text-muted cursor-not-allowed"
                            }`}
                        >
                          <ShoppingBag size={13} />
                          <span>{product.quantity > 0 ? "Order via WhatsApp" : "Out of Stock"}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Samples Showcase */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
            Recent Print Samples
          </h2>
          <p className="text-xs text-muted max-w-md mx-auto">
            High resolution outputs showcasing detail quality and surface finishing standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {samples.map((s, idx) => (
            <div
              key={idx}
              className="border border-border bg-surface rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              {/* Mock 3D print render using gradient */}
              <div className={`w-full aspect-video bg-gradient-to-br ${s.imageGrad} flex items-center justify-center border-b border-border relative overflow-hidden group`}>
                <Printer size={40} className="text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[9px] font-bold text-primary border border-primary/20 uppercase">
                  {s.material}
                </span>
              </div>
              <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="font-heading font-bold text-sm text-foreground">{s.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
                </div>
                <div className="text-[10px] text-primary font-semibold pt-3 border-t border-border/50">
                  {s.features}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
