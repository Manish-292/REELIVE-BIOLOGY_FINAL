import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Target, Heart, Award, FileText, BadgeAlert } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto px-6 md:px-12">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-24">
        <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold">
          Corporate Profile
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-primary mt-2">
          About REELIVE BIOLOGY
        </h1>
        <p className="text-sm text-slate-500 max-w-md mt-4 leading-relaxed font-sans">
          Establishing national benchmarks in clinical and surgical consumable distribution.
        </p>
      </div>

      {/* Intro block - splits text and large logo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">
            Our Vision: Quality Delivered. Care Ensured.
          </h2>
          <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
            REELIVE BIOLOGY operates as a premier medical and surgical distribution channel, bridging the gap between state-of-the-art biological manufacturing and bedside patient care. Under the directive leadership of CEO K Ramakrishna, we facilitate the procurement of clinical supplies for healthcare hubs, medical stores, and hospital units across the subcontinent.
          </p>
          <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
            Our business model is anchored on strict regulatory compliance, transparent batch testing, and temperature-controlled logistics, ensuring every consumable delivered preserves sterile efficacy.
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          {/* Logo representation */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 bg-brand-primary/5 rounded-full border border-brand-primary/10 flex items-center justify-center shadow-inner">
            <div className="relative w-44 h-44 animate-pulse-slow">
              <Image
                src="/logo.png"
                alt="Reelive Biology Logo"
                fill
                className="object-contain filter brightness-125 drop-shadow-[0_0_20px_rgba(13,75,47,0.25)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="glass-card-light rounded-3xl border border-brand-primary/10 p-8 md:p-16 mb-32 relative overflow-hidden">
        {/* Subtle green ambient light */}
        <div className="absolute top-0 right-0 w-[400px] h-[200px] bg-brand-emerald/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
            <div className="w-20 h-20 rounded-3xl bg-brand-primary/5 flex items-center justify-center text-brand-primary mb-2 shadow-sm border border-brand-primary/10">
              <Award className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-3xl font-bold text-brand-primary">
              Executive Leadership
            </h3>
            <p className="text-xs uppercase tracking-widest text-brand-emerald font-semibold">
              REELIVE BIOLOGY
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6 text-slate-600 leading-relaxed font-sans text-sm md:text-base">
            <div className="border-l-4 border-brand-emerald pl-6 py-2 italic font-serif text-slate-800 text-lg md:text-xl mb-2">
              &ldquo;Healthcare providers deserve surgical supplies that do not compromise. Our operational mission is simple: to make sure clinical consumables are reliable, safe, and delivered on time.&rdquo;
            </div>
            <div>
              <span className="font-bold text-brand-primary text-lg block">K Ramakrishna</span>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold block">Chief Executive Officer</span>
              <div className="text-xs text-brand-primary block mt-1">
                <a href="tel:+919490165605" className="hover:underline cursor-none">+91 9490165605</a>
                <span className="mx-2">|</span>
                <a href="mailto:reelivebiology@gmail.com" className="hover:underline cursor-none">reelivebiology@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="mb-20">
        <h3 className="font-serif text-3xl font-bold text-brand-primary text-center mb-16">
          Our Operational Pillars
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1 */}
          <div className="flex flex-col gap-4 p-8 rounded-2xl bg-white border border-brand-primary/5 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-inner shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl font-bold text-brand-primary">
              Medical-Grade Integrity
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              All distributed batches undergo double sterile checks and packaging audits. We refuse substandard lines to preserve patient trust.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col gap-4 p-8 rounded-2xl bg-white border border-brand-primary/5 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-inner shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl font-bold text-brand-primary">
              Distribution Precision
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              We coordinate supply chains that optimize hospital workflows, keeping inventory levels filled, avoiding operation room delays.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col gap-4 p-8 rounded-2xl bg-white border border-brand-primary/5 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shadow-inner shrink-0">
              <Heart className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl font-bold text-brand-primary">
              Responsible Care
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Our support line connects buyers directly to our CEO, ensuring corporate distribution issues are solved with executive care.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
