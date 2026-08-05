import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-brand-dark-bg text-white border-t border-brand-light/20 pt-20 pb-10">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-1.5 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full bg-white p-1 shadow-sm flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image
                    src="/logo.png"
                    alt="Reelive Biology Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-white">
                  REELIVE BIOLOGY
                </span>
                <span className="text-[10px] uppercase tracking-widest text-brand-emerald-light font-medium">
                  Quality Medical Distribution
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 font-sans leading-relaxed">
              Premium distributor of medical & surgical supplies across India. Delivering clinical excellence, ensuring care and responsibility.
            </p>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-brand-emerald-light font-semibold">
                Tagline
              </span>
              <span className="font-serif italic text-white/80">
                Delivering Quality. Ensuring Care.
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Corporate Links
            </h4>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <Link href="/" className="hover:text-white transition-colors duration-300">
                Home Page
              </Link>
              <Link href="/products" className="hover:text-white transition-colors duration-300">
                Product Catalog
              </Link>
              <Link href="/about" className="hover:text-white transition-colors duration-300">
                About the Company
              </Link>
              <a href="tel:+919490165605" className="hover:text-white transition-colors duration-300 cursor-none">
                Contact & Support
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Distributed Products
            </h4>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <Link href="/products" className="hover:text-white transition-colors duration-300">
                Disposable Syringe (₹20)
              </Link>
              <Link href="/products" className="hover:text-white transition-colors duration-300">
                Disposable Skin Stapler (₹1,790)
              </Link>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg font-semibold tracking-wide text-white">
              Headquarters
            </h4>
            <div className="flex flex-col gap-4 text-sm text-white/60">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-emerald-light shrink-0 mt-0.5" />
                <span>
                  1-62/33, Sri Rangapuram Colony,<br />
                  Opp. Candeur 40 Apartments,<br />
                  Miyapur, Hyderabad – 500049
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-emerald-light shrink-0" />
                <a href="tel:+919490165605" className="hover:text-white transition-colors duration-300 cursor-none">
                  +91 9490165605
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-emerald-light shrink-0" />
                <a href="mailto:reelivebiology@gmail.com" className="hover:text-white transition-colors duration-300 cursor-none">
                  reelivebiology@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <div>
            &copy; {new Date().getFullYear()} REELIVE BIOLOGY. All rights reserved.
          </div>
          <div className="font-serif tracking-widest text-brand-emerald-light uppercase font-semibold">
            Reliable Products. Responsible Service.
          </div>
          <div className="flex gap-6">
            <span>CEO: K Ramakrishna</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
