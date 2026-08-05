"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle, Navigation } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "", product: "syringe" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
      // Reset form
      setFormState({ name: "", email: "", phone: "", message: "", product: "syringe" });
    }, 800);
  };

  // Maps navigation URL
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Miyapur+Opp+Candeur+40+Apartments+Hyderabad";

  // Prefilled WhatsApp Enquiry URL based on form data
  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello REELIVE BIOLOGY, I am submitting a bulk procurement enquiry for surgical consumables.\nName: ${formState.name || "Buyer"}\nPhone: ${formState.phone || "N/A"}\nInterested Product: ${formState.product === "syringe" ? "Disposable Syringe" : "Disposable Skin Stapler"}`
    );
    window.open(`https://wa.me/919490165605?text=${text}`, "_blank");
  };

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto px-6 md:px-12">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-20">
        <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold">
          Connect with Procurement
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-primary mt-2">
          Contact REELIVE BIOLOGY
        </h1>
        <p className="text-sm text-slate-500 max-w-lg mt-4 leading-relaxed font-sans">
          Connect directly with CEO K Ramakrishna for custom bulk medical supply contracts and logistics arrangements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-brand-primary mb-2">
                REELIVE BIOLOGY Office
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed font-sans">
                Our logistics network supports deliveries across the Indian subcontinent. Get in touch with our Hyderabad headquarters.
              </p>
            </div>

            {/* Address */}
            <div className="flex gap-4 items-start p-6 rounded-2xl bg-white border border-brand-primary/5 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="text-sm">
                <span className="font-serif font-bold text-brand-primary block mb-1">Headquarters</span>
                <span className="text-slate-600 leading-relaxed font-sans">
                  1-62/33, Sri Rangapuram Colony,<br />
                  Opp. Candeur 40 Apartments,<br />
                  Miyapur, Hyderabad – 500049
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 items-start p-6 rounded-2xl bg-white border border-brand-primary/5 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-sm">
                <span className="font-serif font-bold text-brand-primary block mb-1">Direct Hotline</span>
                <span className="text-slate-600 leading-relaxed font-sans block">
                  CEO K Ramakrishna: <a href="tel:+919490165605" className="hover:underline font-bold cursor-none">+91 9490165605</a>
                </span>
                <span className="text-slate-400 font-sans block text-xs mt-1">
                  Availability: Mon - Sat, 9:00 AM - 7:00 PM
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-start p-6 rounded-2xl bg-white border border-brand-primary/5 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-sm">
                <span className="font-serif font-bold text-brand-primary block mb-1">Email Procurement</span>
                <span className="text-slate-600 leading-relaxed font-sans block">
                  <a href="mailto:reelivebiology@gmail.com" className="hover:underline cursor-none">reelivebiology@gmail.com</a>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Dial Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+919490165605"
              className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl bg-brand-primary text-white text-xs font-semibold uppercase tracking-widest hover:bg-brand-emerald transition-all duration-300 shadow-md shadow-brand-primary/10 cursor-none"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <button
              onClick={handleWhatsAppDirect}
              className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-none"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp Direct
            </button>
          </div>

        </div>

        {/* Right: Contact Form & Maps placeholder */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          
          {/* Form */}
          <div className="glass-card-light rounded-3xl border border-brand-primary/10 p-8 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-brand-primary mb-6">
              Distribution Inquiry Form
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
                <CheckCircle className="w-16 h-16 text-brand-emerald-light" />
                <h4 className="font-serif text-2xl font-bold text-brand-primary">
                  Inquiry Received Successfully
                </h4>
                <p className="text-sm text-slate-600 max-w-sm">
                  Thank you for your bulk enquiry. CEO K Ramakrishna or a representative will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-full border border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-xs font-semibold uppercase tracking-widest cursor-none"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Dr. Satish Prasad"
                      className="w-full bg-slate-50 border border-brand-primary/10 hover:border-brand-emerald focus:border-brand-emerald outline-none rounded-xl px-4 py-3 text-sm transition-colors duration-300 cursor-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="e.g. +91 9876543210"
                      className="w-full bg-slate-50 border border-brand-primary/10 hover:border-brand-emerald focus:border-brand-emerald outline-none rounded-xl px-4 py-3 text-sm transition-colors duration-300 cursor-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="name@hospital.com"
                      className="w-full bg-slate-50 border border-brand-primary/10 hover:border-brand-emerald focus:border-brand-emerald outline-none rounded-xl px-4 py-3 text-sm transition-colors duration-300 cursor-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="product" className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      Interested Product
                    </label>
                    <select
                      id="product"
                      value={formState.product}
                      onChange={(e) => setFormState({ ...formState, product: e.target.value })}
                      className="w-full bg-slate-50 border border-brand-primary/10 hover:border-brand-emerald focus:border-brand-emerald outline-none rounded-xl px-4 py-3 text-sm transition-colors duration-300 cursor-none"
                    >
                      <option value="syringe">Disposable Syringe (₹20)</option>
                      <option value="stapler">Disposable Skin Stapler (₹1,790)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Specify volume requirements and shipping details..."
                    className="w-full bg-slate-50 border border-brand-primary/10 hover:border-brand-emerald focus:border-brand-emerald outline-none rounded-xl px-4 py-3 text-sm transition-colors duration-300 cursor-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-brand-primary/10 cursor-none"
                >
                  <Send className="w-4 h-4" />
                  Submit Corporate Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Styled Maps Placeholder */}
          <div className="glass-card-light rounded-3xl border border-brand-primary/10 overflow-hidden shadow-sm relative group h-64">
            {/* Dark green stylized vector visual representing a grid map */}
            <div className="absolute inset-0 bg-brand-primary flex flex-col justify-center items-center text-center p-6 select-none">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-emerald-light mb-4 shadow-sm animate-pulse-slow">
                <MapPin className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-lg font-bold text-white mb-1">
                Sri Rangapuram Colony, Miyapur, Hyderabad
              </h4>
              <p className="text-xs text-white/50 mb-6 font-sans">
                Opposite Candeur 40 Apartments — Miyapur Hub
              </p>
              
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full bg-brand-emerald hover:bg-brand-emerald-light text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 shadow-md cursor-none"
              >
                <Navigation className="w-3.5 h-3.5" />
                Navigate on Google Maps
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
