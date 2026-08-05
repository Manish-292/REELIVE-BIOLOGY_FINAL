"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-4 bg-[#0D4B2F]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/10"
          : "py-6 bg-[#0D4B2F]/90 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full bg-white p-1 shadow-sm transition-transform duration-500 group-hover:rotate-12 flex items-center justify-center">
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
            <span className="font-serif text-lg md:text-xl font-bold tracking-wider text-white">
              REELIVE BIOLOGY
            </span>
            <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-medium">
              Medical & Surgical
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm tracking-widest uppercase font-medium transition-colors duration-300 ${
                    isActive ? "text-emerald-300 font-semibold" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-emerald-300 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          <a
            href="tel:+919490165605"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-emerald-400/40 bg-white/10 hover:bg-emerald-600 hover:border-emerald-500 text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Inquire Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-white/90 hover:text-white transition-colors duration-300"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-80 bg-[#052416]/95 border-l border-white/10 backdrop-blur-xl z-40 transition-transform duration-500 shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-28 px-10 gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg tracking-widest uppercase font-medium transition-colors duration-300 ${
                  isActive ? "text-emerald-300 font-bold" : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <a
            href="tel:+919490165605"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 mt-8 px-6 py-3.5 rounded-xl border border-emerald-400/50 bg-emerald-500/10 hover:bg-emerald-600 text-white text-sm font-semibold uppercase tracking-widest transition-all duration-300"
          >
            <PhoneCall className="w-4 h-4" />
            Inquire Now
          </a>
        </div>
      </div>
    </nav>
  );
}
