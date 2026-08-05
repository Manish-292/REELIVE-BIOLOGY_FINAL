"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useAnimation, useInView } from "framer-motion";
import gsap from "gsap";
import {
  Shield,
  Truck,
  Award,
  ArrowRight,
  Briefcase,
  UserCheck,
  CheckCircle2,
  Users
} from "lucide-react";
import { Product } from "@/lib/productsStore";

// Default fallback preview products
const defaultProducts: Product[] = [
  {
    id: "syringe",
    name: "Disposable Syringe",
    category: "Medical Essentials",
    price: "",
    image: "/syringe.png",
    intro: "Premium single-use medical grade syringe built under strict cleanroom operations.",
    description: "",
    specs: [],
    features: [],
    inStock: true,
    createdAt: "",
  },
  {
    id: "stapler",
    name: "Disposable Skin Stapler",
    category: "Surgical Consumables",
    price: "",
    image: "/stapler.png",
    intro: "Ergonomic medical-grade skin stapler for secure and swift surgical wound closure.",
    description: "",
    specs: [],
    features: [],
    inStock: true,
    createdAt: "",
  },
];

// CountUp Component for animated counters
function Counter({ value, suffix = "", delay = 0 }: { value: number; suffix?: string; delay?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function: easeOutQuad
        const easedProgress = progress * (2 - progress);
        
        setCount(Math.floor(easedProgress * (end - start) + start));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      setTimeout(() => {
        requestAnimationFrame(animate);
      }, delay * 1000);
    }
  }, [isInView, value, delay]);

  return (
    <span ref={ref} className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-white block mb-2">
      {count}
      {suffix}
    </span>
  );
}

// 3D Tilt Card Wrapper Component
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-all duration-300 ease-out will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const words = "Delivering Quality. Ensuring Care.".split(" ");

  // Dynamic products state
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(defaultProducts);

  useEffect(() => {
    async function loadDynamicCatalog() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success && Array.isArray(data.products) && data.products.length > 0) {
          setCatalogProducts(data.products);
        }
      } catch (err) {
        console.error("Failed to load catalog products:", err);
      }
    }
    loadDynamicCatalog();
  }, []);

  // Logo assembly animations
  const leftWingControls = useAnimation();
  const rightWingControls = useAnimation();
  const titleControls = useAnimation();
  const contentControls = useAnimation();

  useEffect(() => {
    const startAnimations = async () => {
      await Promise.all([
        leftWingControls.start({ x: 0, opacity: 1, rotate: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }),
        rightWingControls.start({ x: 0, opacity: 1, rotate: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }),
      ]);
      
      await titleControls.start({ y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } });

      contentControls.start({ y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } });
    };

    startAnimations();
  }, [leftWingControls, rightWingControls, titleControls, contentControls]);

  // Magnetic Button Effect helper
  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: "power2.out" });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <div className="relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-20 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70vw] h-[40vh] bg-brand-emerald/5 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto text-center flex flex-col items-center z-10">
          
          {/* Logo Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }}
            className="relative w-40 h-40 md:w-48 md:h-48 mb-8 bg-white/50 backdrop-blur-md rounded-full border border-brand-primary/10 flex items-center justify-center shadow-xl shadow-brand-primary/5 p-4 animate-pulse-slow"
          >
            <div className="relative w-full h-full animate-float-slow">
              <Image
                src="/logo.png"
                alt="Reelive Biology Logo"
                fill
                className="object-contain filter brightness-110 drop-shadow-[0_0_20px_rgba(13,75,47,0.25)]"
              />
            </div>
          </motion.div>

          {/* Company Name */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={titleControls}
            className="mb-8"
          >
            <h1 className="font-serif text-4xl md:text-7xl font-bold tracking-widest text-brand-primary drop-shadow-sm uppercase">
              REELIVE BIOLOGY
            </h1>
            <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-brand-emerald font-semibold mt-2">
              Medical & Surgical Distribution
            </p>
          </motion.div>

          {/* Heading Cinematic text reveal */}
          <div className="mb-6 overflow-hidden">
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-slate-800 flex justify-center flex-wrap gap-x-3 gap-y-1 leading-snug">
              {words.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 1.2 + idx * 0.1, duration: 0.6 } }}
                  className={idx < 2 ? "text-brand-primary" : "text-brand-emerald"}
                >
                  {word}
                </motion.span>
              ))}
            </h2>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={contentControls}
            className="text-md md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-12 font-sans"
          >
            Trusted Medical & Surgical Distribution Across India. Delivering premium equipment directly to clinical providers.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={contentControls}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full"
          >
            <Link
              href="/products"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              className="btn-hover-effect relative px-10 py-4 w-full sm:w-auto rounded-full bg-brand-primary text-white text-sm font-semibold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-brand-primary/10 hover:shadow-brand-primary/20 flex items-center justify-center gap-2 group"
            >
              Explore Products
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            <a
              href="tel:+919490165605"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              className="btn-hover-effect relative px-10 py-4 w-full sm:w-auto rounded-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-sm font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center"
            >
              Contact Us
            </a>
          </motion.div>

        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className="relative py-24 bg-brand-primary border-y border-brand-light/10 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-emerald-light via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-brand-emerald-light font-bold">
              Distributor Integrity
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-white mt-2">
              National Footprint of Medical Reliability
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-brand-emerald-light shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                <Award className="w-6 h-6" />
              </div>
              <Counter value={15} suffix="+" />
              <span className="text-sm uppercase tracking-widest text-white/60 font-medium">
                Years of Dedication
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-brand-emerald-light shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                <Shield className="w-6 h-6" />
              </div>
              <Counter value={100} suffix="%" />
              <span className="text-sm uppercase tracking-widest text-white/60 font-medium">
                Premium Quality
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-brand-emerald-light shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                <UserCheck className="w-6 h-6" />
              </div>
              <Counter value={24} suffix="/7" />
              <span className="text-sm uppercase tracking-widest text-white/60 font-medium">
                Trusted Service
              </span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-brand-emerald-light shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                <Truck className="w-6 h-6" />
              </div>
              <Counter value={500} suffix="+" />
              <span className="text-sm uppercase tracking-widest text-white/60 font-medium">
                Across India Supplies
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col items-center text-center mb-20">
            <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold">
              Core Capabilities
            </span>
            <h3 className="font-serif text-3xl md:text-5xl font-semibold text-brand-primary mt-2">
              Why Healthcare Leaders Choose Reelive
            </h3>
            <p className="text-sm text-slate-500 max-w-md mt-4 font-sans leading-relaxed">
              We connect healthcare centers with surgical manufacturers under strict, medical-grade operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <TiltCard>
              <div className="glass-card-light h-full p-8 md:p-10 rounded-3xl border border-brand-primary/10 flex flex-col gap-6 select-none">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-sm">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-brand-primary">
                  Wide Range of Medical Products
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Covering surgical consumables, disposable supplies, and diagnostic instruments directly matching medical specifications.
                </p>
              </div>
            </TiltCard>

            {/* Card 2 */}
            <TiltCard>
              <div className="glass-card-light h-full p-8 md:p-10 rounded-3xl border border-brand-primary/10 flex flex-col gap-6 select-none">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-sm">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-brand-primary">
                  Premium Quality Surgical Supplies
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Sourced from certified, state-of-the-art manufacturing plants with rigorous testing policies to ensure safety and clinical precision.
                </p>
              </div>
            </TiltCard>

            {/* Card 3 */}
            <TiltCard>
              <div className="glass-card-light h-full p-8 md:p-10 rounded-3xl border border-brand-primary/10 flex flex-col gap-6 select-none">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-brand-primary">
                  Trusted Brands Only
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Partnered strictly with vetted, global clinical brands that hold certifications from national and international regulatory boards.
                </p>
              </div>
            </TiltCard>

            {/* Card 4 */}
            <div className="md:col-span-1.5 md:flex md:justify-end">
              <TiltCard className="w-full md:max-w-md">
                <div className="glass-card-light h-full p-8 md:p-10 rounded-3xl border border-brand-primary/10 flex flex-col gap-6 select-none">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-sm">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-brand-primary">
                    Reliable Service
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans">
                    A dedicated client services team providing account oversight, regulatory paperwork handling, and seamless logistics coordination.
                  </p>
                </div>
              </TiltCard>
            </div>

            {/* Card 5 */}
            <div className="md:col-span-1.5 md:flex md:justify-start">
              <TiltCard className="w-full md:max-w-md">
                <div className="glass-card-light h-full p-8 md:p-10 rounded-3xl border border-brand-primary/10 flex flex-col gap-6 select-none">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-sm">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-brand-primary">
                    On-Time Delivery Across India
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans">
                    Equipped with a cold-chain integrated transport network and strategic hubs to ensure deliveries are completed safely on schedule.
                  </p>
                </div>
              </TiltCard>
            </div>

          </div>

        </div>
      </section>

      {/* 4. DYNAMIC PRODUCT SNEAK PEEK SECTION */}
      <section className="relative py-28 px-6 bg-brand-silver/50 border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold">
            Curated Catalog
          </span>
          <h3 className="font-serif text-3xl md:text-5xl font-semibold text-brand-primary mt-2 mb-6">
            Explore Our Specialty Supplies
          </h3>
          <p className="text-sm text-slate-500 max-w-lg mx-auto mb-12">
            REELIVE BIOLOGY maintains stock of select premium distributor lines. View technical details and request clinical brochures.
          </p>

          {/* Dynamic Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch max-w-6xl mx-auto">
            {catalogProducts.slice(0, 6).map((prod) => (
              <div
                key={prod.id}
                className="glass-card-light w-full p-6 rounded-3xl border border-brand-primary/10 shadow-sm flex flex-col justify-between items-center text-center group hover:border-brand-emerald/30 transition-all duration-300"
              >
                <div className="w-full flex flex-col items-center">
                  {/* Image container */}
                  <div className="relative w-full h-56 mb-6 rounded-2xl overflow-hidden bg-brand-primary/5">
                    <Image
                      src={prod.image || "/syringe.png"}
                      alt={prod.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-w-7xl) 100vw"
                    />
                    {prod.category && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-primary/80 backdrop-blur-md text-[10px] text-white font-semibold uppercase tracking-wider">
                        {prod.category}
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif text-xl font-bold text-brand-primary group-hover:text-brand-emerald transition-colors">
                    {prod.name}
                  </h4>
                  <p className="text-xs tracking-widest uppercase text-brand-emerald font-semibold mt-1">
                    {prod.category}
                  </p>

                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-3 bg-brand-primary/5 px-3 py-1.5 rounded-full border border-brand-primary/10">
                    Direct Distributor Supply
                  </div>
                </div>

                <Link
                  href={`/products/${prod.id}`}
                  className="mt-6 px-6 py-2.5 rounded-full border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-300 text-xs font-semibold uppercase tracking-widest"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-primary text-white text-xs font-semibold uppercase tracking-widest shadow-lg shadow-brand-primary/10 hover:bg-brand-emerald transition-all duration-300"
            >
              Explore Complete Products Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
