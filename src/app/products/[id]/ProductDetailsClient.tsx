"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, MessageSquare, Phone, ShieldCheck, CheckSquare, Truck, RefreshCw } from "lucide-react";
import { Product } from "@/lib/productsStore";

export default function ProductDetailsClient() {
  const params = useParams();
  const [id, setId] = useState<string>("");

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const pathParts = window.location.pathname.split("/").filter(Boolean);
      const resolvedId = pathParts[pathParts.length - 1] || (params?.id as string);
      setId(resolvedId);
    } else {
      setId(params?.id as string);
    }
  }, [params]);

  useEffect(() => {
    if (!id) return;
    async function loadProduct() {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <RefreshCw className="w-8 h-8 animate-spin text-brand-primary" />
        <span className="text-sm text-slate-500 uppercase tracking-widest font-semibold">
          Loading Technical Spec Sheet...
        </span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-6 px-6">
        <h2 className="font-serif text-3xl font-bold text-brand-primary">
          Product Details Unresolved
        </h2>
        <p className="text-sm text-slate-500 max-w-md">
          The requested product ID does not exist in the live catalog or has been deleted by an administrator.
        </p>
        <Link
          href="/products"
          className="px-6 py-2.5 rounded-full bg-brand-primary text-white text-xs font-semibold uppercase tracking-widest"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/919490165605?text=${encodeURIComponent(
    `Hello REELIVE BIOLOGY, I am interested in bulk distribution for the product: ${product.name}. Please share technical specification sheets and packaging formats.`
  )}`;

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto px-6 md:px-12">
      {/* Back button */}
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-primary transition-colors duration-300 mb-12 group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
        Back to Products Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
        
        {/* Left: Product Image */}
        <div className="lg:col-span-5">
          <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden bg-brand-primary/5 border border-brand-primary/10 shadow-md">
            <Image
              src={product.image || "/syringe.png"}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-w-7xl) 100vw"
            />
            <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-brand-primary/80 backdrop-blur-md text-xs text-white font-semibold uppercase tracking-wider">
              {product.category}
            </div>

            {/* In Stock Badge */}
            <div className="absolute top-6 right-6">
              {product.inStock !== false ? (
                <span className="px-4 py-1.5 rounded-full bg-emerald-600/90 backdrop-blur-md text-xs text-white font-bold uppercase tracking-wider">
                  In Stock
                </span>
              ) : (
                <span className="px-4 py-1.5 rounded-full bg-slate-800/90 backdrop-blur-md text-xs text-slate-200 font-bold uppercase tracking-wider">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold mb-2 block">
              REELIVE BIOLOGY Lines
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-brand-primary mb-6 leading-tight">
              {product.name}
            </h1>
            
            {/* Status block */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-xs text-brand-emerald bg-brand-emerald/10 px-3 py-1.5 rounded-full border border-brand-emerald/20 font-semibold uppercase tracking-wider">
                Direct Distributor Supply
              </span>
              {product.price && (
                <span className="text-xs text-slate-500 font-sans">
                  Ref Price: &#8377;{product.price}
                </span>
              )}
            </div>

            <p className="text-slate-600 leading-relaxed font-sans mb-8">
              {product.description || product.intro}
            </p>

            {/* Key features */}
            {product.features && product.features.length > 0 && (
              <div className="mb-8">
                <h4 className="font-serif text-lg font-semibold text-brand-primary mb-4 flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-brand-emerald" />
                  Clinical Features
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600">
                  {product.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald mt-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Enquiry Actions */}
          <div className="border-t border-brand-primary/10 pt-8 flex flex-col sm:flex-row gap-6">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl bg-brand-emerald hover:bg-brand-primary text-white text-sm font-semibold uppercase tracking-widest transition-all duration-300 shadow-md shadow-brand-emerald/20"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp Enquiry
            </a>

            <a
              href="tel:+919490165605"
              className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-sm font-semibold uppercase tracking-widest transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              Call representative
            </a>
          </div>

        </div>
      </div>

      {/* Specifications Table */}
      {product.specs && product.specs.length > 0 && (
        <div className="glass-card-light rounded-3xl border border-brand-primary/10 p-8 md:p-12 mb-20">
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-primary mb-8 flex items-center gap-3 border-b border-brand-primary/5 pb-4">
            <ShieldCheck className="w-7 h-7 text-brand-emerald" />
            Technical Specifications Sheet
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {product.specs.map((spec, sIdx) => (
              <div
                key={sIdx}
                className="flex justify-between items-center py-3 border-b border-brand-primary/5 text-sm"
              >
                <span className="font-medium text-slate-500 font-sans">{spec.label}</span>
                <span className="font-semibold text-brand-primary font-sans text-right max-w-[60%]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Distribution Trust callout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h5 className="font-serif text-lg font-bold text-brand-primary mb-1">
              Quality Guaranteed
            </h5>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              All stock holds regulatory certifications and cleanroom compliance records.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h5 className="font-serif text-lg font-bold text-brand-primary mb-1">
              Cold Chain Logistics
            </h5>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Ensuring medical products are transported under ideal climatic conditions.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h5 className="font-serif text-lg font-bold text-brand-primary mb-1">
              Procurement Support
            </h5>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              CEO K Ramakrishna supports procurement with documentation and direct communication.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
