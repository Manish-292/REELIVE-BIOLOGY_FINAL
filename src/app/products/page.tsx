"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquare, Phone, RefreshCw, Search } from "lucide-react";
import { Product } from "@/lib/productsStore";

const fallbackProducts: Product[] = [
  {
    id: "syringe",
    name: "Disposable Syringe",
    category: "Medical Essentials",
    price: "",
    image: "/syringe.png",
    intro: "Premium single-use medical grade syringe built under strict cleanroom operations.",
    description: "Engineered to ensure patient safety and dose accuracy, REELIVE BIOLOGY's Disposable Syringes feature a clear barrel for clear fluid visibility.",
    specs: [{ label: "Capacity Options", value: "2ml, 5ml, 10ml" }],
    features: ["Ultra-clear barrel structure"],
    inStock: true,
    createdAt: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "stapler",
    name: "Disposable Skin Stapler",
    category: "Surgical Consumables",
    price: "",
    image: "/stapler.png",
    intro: "Ergonomic medical-grade skin stapler for secure and swift surgical wound closure.",
    description: "Designed for rapid wound closure and surgical efficiency, REELIVE BIOLOGY's Disposable Skin Stapler features 35 preloaded staples.",
    specs: [{ label: "Staple Count", value: "35 Staples" }],
    features: ["Ergonomic grip handles"],
    inStock: true,
    createdAt: "2026-08-01T00:00:00.000Z",
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;

    glow.style.opacity = "0.15";
    glow.style.left = `${x - 150}px`;
    glow.style.top = `${y - 150}px`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
    glow.style.opacity = "0";
  };

  const handleWhatsAppEnquiry = (e: React.MouseEvent, productName: string) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello REELIVE BIOLOGY, I would like to inquire about bulk distribution for the product: ${productName}. Please share the technical brochure and bulk terms.`
    );
    window.open(`https://wa.me/919490165605?text=${text}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { delay: (index % 3) * 0.15, duration: 0.6, ease: "easeOut" },
      }}
      viewport={{ once: true, amount: 0.2 }}
      className="w-full flex"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card-light relative w-full rounded-3xl p-6 border border-brand-primary/10 transition-all duration-300 ease-out select-none overflow-hidden group shadow-lg shadow-brand-primary/5 hover:shadow-brand-emerald/10 hover:border-brand-emerald/30 flex flex-col justify-between min-h-[560px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={glowRef}
          className="absolute w-[300px] h-[300px] bg-brand-emerald rounded-full blur-[100px] pointer-events-none opacity-0 transition-opacity duration-300"
        />

        <div>
          {/* Large Image Container */}
          <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-brand-primary/5 border border-brand-primary/5 mb-6">
            <Image
              src={product.image || "/syringe.png"}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              sizes="(max-w-7xl) 100vw"
            />
            {/* Category tag */}
            <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-brand-primary/80 backdrop-blur-md text-[10px] text-white font-semibold uppercase tracking-wider border border-white/10">
              {product.category}
            </div>

            {/* Stock status tag */}
            <div className="absolute top-4 right-4">
              {product.inStock !== false ? (
                <span className="px-3 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider">
                  In Stock
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-slate-700/90 text-slate-200 text-[10px] font-bold uppercase tracking-wider">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-2xl font-bold text-brand-primary group-hover:text-brand-emerald transition-colors duration-300">
              {product.name}
            </h3>
            <p className="text-sm text-slate-600 font-sans leading-relaxed line-clamp-2">
              {product.intro || product.description}
            </p>

            {/* Short specs list */}
            {product.specs && product.specs.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {product.specs.slice(0, 2).map((spec, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-[11px] font-sans text-brand-primary/70 bg-brand-primary/5 px-2.5 py-1 rounded-md"
                  >
                    {spec.label}: {spec.value}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Call-to-actions */}
        <div className="mt-6 border-t border-brand-primary/5 pt-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block">
                Procurement
              </span>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Direct Distribution
              </span>
            </div>
            <span className="text-xs text-brand-emerald font-semibold uppercase tracking-widest bg-brand-emerald/10 px-3 py-1.5 rounded-lg border border-brand-emerald/20">
              Medical Grade
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Link
              href={`/products/${product.id}`}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
            >
              View Specs
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={(e) => handleWhatsAppEnquiry(e, product.name)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md shadow-brand-primary/10 hover:shadow-brand-emerald/20 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Enquiry
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function ProductsPage() {
  const [productList, setProductList] = useState<Product[]>(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success && Array.isArray(data.products) && data.products.length > 0) {
          setProductList(data.products);
        }
      } catch (err) {
        console.error("Failed to fetch dynamic products:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const categories = ["All", ...Array.from(new Set(productList.map((p) => p.category)))];

  const filteredProducts = productList.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto px-6 md:px-12">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold">
          Distributor Catalog
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-primary mt-2">
          Premium Surgical Consumables
        </h1>
        <p className="text-sm text-slate-500 max-w-lg mt-4 leading-relaxed font-sans">
          REELIVE BIOLOGY distributes certified equipment directly from pharmaceutical cleanrooms to clinical clinics, medical retailers, and hospitals nationwide.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 max-w-5xl mx-auto">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20"
                  : "bg-brand-primary/5 text-brand-primary hover:bg-brand-primary/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Field */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search catalog..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-xs text-brand-primary outline-none focus:border-brand-emerald transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="py-20 text-center flex flex-col items-center gap-3 text-slate-500">
          <RefreshCw className="w-6 h-6 animate-spin text-brand-emerald" />
          <span className="text-xs uppercase tracking-widest font-semibold">Loading Catalog...</span>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-16 text-center text-slate-500 font-sans">
          <p className="text-lg">No products found matching your filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}

      {/* Trust Callout */}
      <div className="glass-card-light rounded-3xl border border-brand-primary/10 p-8 md:p-12 text-center max-w-3xl mx-auto">
        <h4 className="font-serif text-2xl font-bold text-brand-primary mb-3">
          Bulk Logistics & Corporate Supply Contracts
        </h4>
        <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto mb-6">
          REELIVE BIOLOGY establishes customized corporate rates for bulk distribution. Contact CEO K Ramakrishna for custom quotations, packaging standards, and regulatory paperwork.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:+919490165605"
            className="px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-emerald text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5" />
            Contact Representative
          </a>
          <a
            href="mailto:reelivebiology@gmail.com"
            className="px-6 py-3 rounded-full border border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
          >
            Email Procurement
          </a>
        </div>
      </div>

    </div>
  );
}
