import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag, Truck, Package, Layers, ShieldCheck } from "lucide-react";
import { getProducts3D } from "@/lib/db";
import ImageSlider from "@/components/ImageSlider";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const productsData = await getProducts3D();
  return productsData.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const productsData = await getProducts3D();
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Pre-filled WhatsApp Buy Message
  const buyMessage = encodeURIComponent(
    `Hi Barun, I would like to purchase the 3D Printed Product:\n- *Item:* ${product.title}\n- *Material:* ${product.material}\n- *Price:* ₹${product.price.toLocaleString("en-IN")}\n\nPlease confirm availability and payment details!`
  );

  // Find related products (excluding current)
  const relatedProducts = productsData
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 md:space-y-24">
      {/* Back link */}
      <div>
        <Link
          href="/3d-printing"
          className="inline-flex items-center space-x-2 text-xs font-bold text-muted hover:text-primary uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to 3D Printing Catalog</span>
        </Link>
      </div>

      {/* Main product display grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Image Showcase */}
        <div className="lg:col-span-6 space-y-6">
          <ImageSlider
            images={product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : [])}
            title={product.title}
            outOfStock={product.quantity <= 0}
          />

          {/* Quality badges block */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-surface/30 border border-border p-4 rounded-2xl text-center space-y-1.5 backdrop-blur-sm">
              <Layers size={16} className="text-primary mx-auto" />
              <span className="block text-[10px] uppercase font-bold text-foreground">High Precision</span>
              <span className="block text-[8px] text-muted">Clean layer lines</span>
            </div>
            <div className="bg-surface/30 border border-border p-4 rounded-2xl text-center space-y-1.5 backdrop-blur-sm">
              <ShieldCheck size={16} className="text-primary mx-auto" />
              <span className="block text-[10px] uppercase font-bold text-foreground">Inspected Build</span>
              <span className="block text-[8px] text-muted">No visual defects</span>
            </div>
            <div className="bg-surface/30 border border-border p-4 rounded-2xl text-center space-y-1.5 backdrop-blur-sm">
              <Package size={16} className="text-primary mx-auto" />
              <span className="block text-[10px] uppercase font-bold text-foreground">Secure Box</span>
              <span className="block text-[8px] text-muted">Safe courier transit</span>
            </div>
          </div>
        </div>

        {/* Right Column: Information & CTA */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            {/* Category/Material Badge */}
            <div className="inline-flex items-center space-x-2">
              <span className="inline-block text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full uppercase tracking-wider">
                {product.material}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-3xl sm:text-5xl font-black tracking-tight leading-tight text-foreground">
              {product.title}
            </h1>

            {/* Price & Stock Indicator Row */}
            <div className="flex flex-wrap items-center gap-6 border-y border-border py-4 mt-2">
              <div className="space-y-1">
                <span className="text-[10px] text-muted uppercase tracking-wider font-bold block">Price</span>
                <span className="text-3xl font-heading font-black text-primary text-glow-primary">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="h-8 w-[1px] bg-border hidden sm:block" />

              <div className="space-y-1">
                <span className="text-[10px] text-muted uppercase tracking-wider font-bold block">Availability</span>
                <div className="flex items-center space-x-1.5 mt-1">
                  <span className={`w-2 h-2 rounded-full ${product.quantity > 0 ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
                  <span className="text-xs font-semibold text-foreground">
                    {product.quantity > 0 ? `In Stock (${product.quantity} available)` : "Out of Stock"}
                  </span>
                </div>
              </div>

              <div className="h-8 w-[1px] bg-border hidden sm:block" />

              <div className="space-y-1">
                <span className="text-[10px] text-muted uppercase tracking-wider font-bold block">Est. Delivery</span>
                <div className="flex items-center space-x-1.5 text-xs text-muted mt-1">
                  <Truck size={14} className="text-primary" />
                  <span className="font-semibold text-foreground">{product.deliveryTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Product Description</h3>
            <p className="text-sm text-muted leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Checkout CTA */}
          <div className="space-y-4 pt-4 border-t border-border/60">
            {product.quantity > 0 ? (
              <a
                href={`https://wa.me/917002339624?text=${buyMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all text-center bg-primary hover:bg-primary-hover text-black glow-primary shadow-lg hover:-translate-y-0.5"
              >
                <ShoppingBag size={16} />
                <span>Buy Now via WhatsApp</span>
              </a>
            ) : (
              <div className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest text-center bg-border text-muted cursor-not-allowed">
                <ShoppingBag size={16} />
                <span>Sold Out / Out of Stock</span>
              </div>
            )}
            <p className="text-[10px] text-center text-muted leading-relaxed">
              * Clicking &quot;Buy Now&quot; opens a WhatsApp chat with pre-filled order specs. Shipping calculated upon dispatch details validation.
            </p>
          </div>
        </div>
      </section>

      {/* Related Products Showcase */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8 border-t border-border pt-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-primary font-bold">Recommendations</span>
              <h3 className="font-heading text-2xl font-black text-foreground">You May Also Like</h3>
            </div>
            <Link
              href="/3d-printing"
              className="text-xs font-bold text-primary hover:underline uppercase tracking-wider"
            >
              Browse Full Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rp) => {
              const rpBuyMessage = encodeURIComponent(
                `Hi Barun, I would like to purchase the 3D Printed Product:\n- *Item:* ${rp.title}\n- *Material:* ${rp.material}\n- *Price:* ₹${rp.price.toLocaleString("en-IN")}\n\nPlease confirm availability and payment details!`
              );

              return (
                <div
                  key={rp.id}
                  className="border border-border bg-surface/50 backdrop-blur-sm rounded-2xl overflow-hidden flex flex-col justify-between hover:border-primary/20 transition-all group"
                >
                  <Link
                    href={`/3d-printing/${rp.slug}`}
                    className="block relative aspect-video bg-neutral-900 border-b border-border overflow-hidden flex items-center justify-center cursor-pointer"
                  >
                    {rp.image ? (
                      <img
                        src={rp.image}
                        alt={rp.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Package size={40} className="text-muted" />
                    )}
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[9px] font-bold text-primary border border-primary/20 uppercase">
                      {rp.material}
                    </span>
                    {rp.quantity <= 0 && (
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
                          <Link href={`/3d-printing/${rp.slug}`}>
                            {rp.title}
                          </Link>
                        </h3>
                        <span className="text-sm font-bold text-primary shrink-0">
                          ₹{rp.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed line-clamp-2">{rp.description}</p>
                    </div>

                    <div className="space-y-4 pt-3 border-t border-border/50">
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/3d-printing/${rp.slug}`}
                          className="w-full py-2.5 bg-surface hover:bg-neutral-800 border border-border text-foreground hover:border-muted text-center rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                        >
                          View Details
                        </Link>
                        {rp.quantity > 0 ? (
                          <a
                            href={`https://wa.me/917002339624?text=${rpBuyMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all text-center bg-primary hover:bg-primary-hover text-black glow-primary shadow-sm"
                          >
                            <ShoppingBag size={13} />
                            <span>Order via WhatsApp</span>
                          </a>
                        ) : (
                          <div className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center bg-border text-muted cursor-not-allowed">
                            <ShoppingBag size={13} />
                            <span>Out of Stock</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
