"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Package,
  CheckCircle2,
  XCircle,
  Upload,
  RefreshCw,
  Search,
  Shield,
  Layers,
  ArrowLeft,
  X,
  PlusCircle,
  AlertTriangle,
  Image as ImageIcon
} from "lucide-react";
import { Product, ProductSpec } from "@/lib/productsStore";

export default function AdminDashboardPage() {
  const router = useRouter();

  // Auth state
  const [adminUser, setAdminUser] = useState<{ email: string } | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Create / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Delete Modal State
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Medical Consumables");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [intro, setIntro] = useState("");
  const [description, setDescription] = useState("");
  const [specs, setSpecs] = useState<ProductSpec[]>([
    { label: "Sterilization Standard", value: "EO Gas Sterilized" },
    { label: "Regulatory Compliance", value: "ISO 13485, CE Certified" },
  ]);
  const [features, setFeatures] = useState<string[]>([
    "Medical-grade clinical quality control",
    "Single-use sterile blister packaging",
  ]);
  const [inStock, setInStock] = useState(true);

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. Check Auth Status on Mount
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.authenticated && data.user) {
          setAdminUser(data.user);
          fetchProducts();
        } else {
          router.push("/admin/login");
        }
      } catch (err) {
        router.push("/admin/login");
      } finally {
        setCheckingAuth(false);
      }
    }
    checkAuth();
  }, [router]);

  // Prevent background scroll when modals are open
  useEffect(() => {
    if (isModalOpen || productToDelete) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen, productToDelete]);

  // Fetch all products
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } catch (err) {
      showToast("error", "Failed to load products.");
    } finally {
      setLoadingProducts(false);
    }
  };

  const showToast = (type: "success" | "error", text: string) => {
    setNotification({ type, text });
    setTimeout(() => setNotification(null), 4000);
  };

  // Logout Handler
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
    } catch (err) {
      router.push("/admin/login");
    }
  };

  // Open Modal for Create or Edit
  const openModal = (productToEdit?: Product) => {
    if (productToEdit) {
      setEditingProductId(productToEdit.id);
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setPrice(productToEdit.price || "");
      setImage(productToEdit.image);
      setImagePreview(productToEdit.image);
      setIntro(productToEdit.intro || "");
      setDescription(productToEdit.description || "");
      setSpecs(productToEdit.specs && productToEdit.specs.length > 0 ? productToEdit.specs : [
        { label: "Sterilization Standard", value: "EO Gas Sterilized" }
      ]);
      setFeatures(productToEdit.features && productToEdit.features.length > 0 ? productToEdit.features : [
        "Medical-grade clinical quality control"
      ]);
      setInStock(productToEdit.inStock !== false);
    } else {
      setEditingProductId(null);
      setName("");
      setCategory("Medical Consumables");
      setPrice("");
      setImage("/syringe.png");
      setImagePreview("/syringe.png");
      setIntro("");
      setDescription("");
      setSpecs([
        { label: "Sterilization Standard", value: "EO Gas Sterilized" },
        { label: "Regulatory Compliance", value: "ISO 13485, CE Certified" },
      ]);
      setFeatures([
        "Medical-grade clinical quality control",
        "Single-use sterile blister packaging",
      ]);
      setInStock(true);
    }
    setIsModalOpen(true);
  };

  // Handle Photo Upload
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showToast("error", "Image file must be less than 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImage(base64);
      setImagePreview(base64);
    };
    reader.readAsDataURL(file);
  };

  // Specification helpers
  const handleSpecChange = (index: number, field: "label" | "value", val: string) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = val;
    setSpecs(newSpecs);
  };

  const addSpecRow = () => {
    setSpecs([...specs, { label: "", value: "" }]);
  };

  const removeSpecRow = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  // Feature bullet point helpers
  const handleFeatureChange = (index: number, val: string) => {
    const newFeatures = [...features];
    newFeatures[index] = val;
    setFeatures(newFeatures);
  };

  const addFeatureRow = () => {
    setFeatures([...features, ""]);
  };

  const removeFeatureRow = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Save Product (Submit Form)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast("error", "Product Name is required.");
      return;
    }

    setSubmitting(true);

    const payload = {
      name,
      category,
      price: price.trim(),
      image: image || "/syringe.png",
      intro,
      description,
      specs: specs.filter((s) => s.label.trim() && s.value.trim()),
      features: features.filter((f) => f.trim()),
      inStock,
    };

    try {
      let res;
      if (editingProductId) {
        res = await fetch(`/api/products/${encodeURIComponent(editingProductId)}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Operation failed.");
      }

      showToast("success", editingProductId ? "Product updated successfully!" : "New product added to store!");
      setIsModalOpen(false);
      fetchProducts();
    } catch (err: any) {
      showToast("error", err.message || "Failed to save product.");
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle Stock Status
  const handleToggleStock = async (product: Product) => {
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inStock: !product.inStock }),
      });
      if (res.ok) {
        showToast("success", `${product.name} stock status updated.`);
        fetchProducts();
      }
    } catch (err) {
      showToast("error", "Failed to update stock status.");
    }
  };

  // Confirm Delete Handler (API Execution)
  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(productToDelete.id)}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showToast("success", `Product "${productToDelete.name}" deleted.`);
        setProducts((prev) => prev.filter((p) => p.id !== productToDelete.id));
        setProductToDelete(null);
      } else {
        throw new Error(data.error || "Failed to delete product.");
      }
    } catch (err: any) {
      showToast("error", err.message || "An error occurred while deleting.");
    } finally {
      setDeleting(false);
    }
  };

  // Filter products by search
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4">
        <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
        <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
          Authenticating Administrator...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 md:px-12 font-sans">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl border shadow-xl flex items-center gap-3 text-sm font-semibold ${
              notification.type === "success"
                ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-200"
                : "bg-rose-950/90 border-rose-500/50 text-rose-200"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-400" />
            )}
            <span>{notification.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        
        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-slate-800 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <Link href="/" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Store
              </Link>
              <span className="text-slate-600">|</span>
              <span className="text-xs text-emerald-400 uppercase tracking-widest font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                REELIVE Administrator Portal
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mt-2">
              Medical Product Catalog Management
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>{adminUser?.email}</span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* METRICS & OVERVIEW */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold block mb-1">
                Total Products Listed
              </span>
              <span className="font-serif text-3xl font-bold text-white">
                {products.length}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Package className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold block mb-1">
                Active Medical Categories
              </span>
              <span className="font-serif text-3xl font-bold text-white">
                {new Set(products.map((p) => p.category)).size}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Layers className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold block mb-1">
                In-Stock Products
              </span>
              <span className="font-serif text-3xl font-bold text-emerald-400">
                {products.filter((p) => p.inStock !== false).length}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* TOOLBAR: SEARCH & ADD NEW */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name or category..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-sm text-white focus:border-emerald-400 outline-none transition-all placeholder:text-slate-500"
            />
          </div>

          {/* Add Product CTA */}
          <button
            type="button"
            onClick={() => openModal()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add New Medical Product
          </button>
        </div>

        {/* PRODUCTS LIST GRID */}
        {loadingProducts ? (
          <div className="py-20 text-center text-slate-500 flex flex-col items-center gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-emerald-400" />
            <span>Loading product inventory...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-16 text-center">
            <Package className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-white mb-2">No Products Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
              {searchQuery ? "No products match your search query." : "You have no products listed yet."}
            </p>
            <button
              type="button"
              onClick={() => openModal()}
              className="px-6 py-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold uppercase tracking-widest cursor-pointer"
            >
              Add First Product
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-700 transition-all group relative"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 mb-5">
                    <Image
                      src={product.image || "/syringe.png"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-w-7xl) 100vw"
                    />
                    {/* Category badge */}
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-[10px] text-slate-200 font-semibold uppercase tracking-wider border border-slate-700">
                      {product.category}
                    </span>

                    {/* Stock Status Badge */}
                    <button
                      type="button"
                      onClick={() => handleToggleStock(product)}
                      className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        product.inStock !== false
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                          : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                      }`}
                    >
                      {product.inStock !== false ? "In Stock" : "Out of Stock"}
                    </button>
                  </div>

                  {/* Title & Optional Price */}
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {product.name}
                    </h3>
                    {product.price ? (
                      <span className="font-serif text-lg font-bold text-emerald-400">
                        &#8377;{product.price}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400 uppercase tracking-wider">
                        Price On Request
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {product.description || product.intro}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${product.id}`}
                    target="_blank"
                    className="text-[11px] text-slate-400 hover:text-white transition-colors"
                  >
                    Preview Page &rarr;
                  </Link>

                  <div className="flex items-center gap-2">
                    {/* EDIT BUTTON */}
                    <button
                      type="button"
                      onClick={() => openModal(product)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-emerald-400" />
                      Edit
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      type="button"
                      onClick={() => setProductToDelete(product)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* CREATE / EDIT PRODUCT MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div data-lenis-prevent className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              data-lenis-prevent
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl p-6 md:p-8 my-8 shadow-2xl relative text-slate-100 max-h-[85vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center pb-6 border-b border-slate-800 mb-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                    {editingProductId ? <Pencil className="w-5 h-5 text-emerald-400" /> : <Plus className="w-5 h-5 text-emerald-400" />}
                    {editingProductId ? "Edit Medical Product" : "Add New Medical Product"}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill in product details and upload photo. Price is optional.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSaveProduct} className="flex flex-col gap-6">
                
                {/* 1. Basic Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Disposable Medical Gloves"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-emerald-400 transition-all"
                    />
                  </div>

                  {/* Optional Price */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block flex items-center justify-between">
                      <span>Procurement Price (&#8377;)</span>
                      <span className="text-[10px] text-slate-400 font-normal uppercase">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="e.g. 450 (or leave empty)"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-emerald-400 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                      Product Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-emerald-400 transition-all cursor-pointer"
                    >
                      <option value="Medical Essentials">Medical Essentials</option>
                      <option value="Surgical Consumables">Surgical Consumables</option>
                      <option value="Diagnostic Instruments">Diagnostic Instruments</option>
                      <option value="Personal Protective Equipment">Personal Protective Equipment</option>
                      <option value="Hospital Disposables">Hospital Disposables</option>
                    </select>
                  </div>

                  {/* Stock Status Toggle */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                      Stock Availability
                    </label>
                    <button
                      type="button"
                      onClick={() => setInStock(!inStock)}
                      className={`w-full py-3 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        inStock
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                          : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                      }`}
                    >
                      {inStock ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                      {inStock ? "Available In Stock" : "Currently Out of Stock"}
                    </button>
                  </div>
                </div>

                {/* 2. Photo Upload Section */}
                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-4">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-emerald-400" />
                    Product Photo
                  </label>

                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* Preview Box */}
                    <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shrink-0">
                      {imagePreview ? (
                        <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs">
                          No Photo
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col gap-3 w-full">
                      {/* Upload Button */}
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer border border-slate-700"
                      >
                        <Upload className="w-3.5 h-3.5 text-emerald-400" />
                        Upload Image File from Device
                      </button>

                      <div className="text-[11px] text-slate-500 text-center sm:text-left">
                        OR enter image URL:
                      </div>

                      <input
                        type="text"
                        value={image}
                        onChange={(e) => {
                          setImage(e.target.value);
                          setImagePreview(e.target.value);
                        }}
                        placeholder="/syringe.png or https://..."
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Description Fields */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                    Short Tagline / Intro
                  </label>
                  <input
                    type="text"
                    value={intro}
                    onChange={(e) => setIntro(e.target.value)}
                    placeholder="e.g. Ergonomic latex-free gloves built for clinical procedure precision."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-emerald-400 transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                    Full Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe clinical features, material standards, usage safety..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-emerald-400 transition-all resize-none"
                  />
                </div>

                {/* 4. Dynamic Specifications List */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                      Technical Specifications
                    </label>
                    <button
                      type="button"
                      onClick={addSpecRow}
                      className="text-xs text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Add Spec Line
                    </button>
                  </div>

                  <div data-lenis-prevent className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                    {specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Spec Label (e.g. Material)"
                          value={spec.label}
                          onChange={(e) => handleSpecChange(sIdx, "label", e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs outline-none focus:border-emerald-400"
                        />
                        <input
                          type="text"
                          placeholder="Value (e.g. Polypropylene)"
                          value={spec.value}
                          onChange={(e) => handleSpecChange(sIdx, "value", e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs outline-none focus:border-emerald-400"
                        />
                        <button
                          type="button"
                          onClick={() => removeSpecRow(sIdx)}
                          className="p-2 text-rose-400 hover:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Dynamic Key Features Bullet Points */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                      Key Clinical Features
                    </label>
                    <button
                      type="button"
                      onClick={addFeatureRow}
                      className="text-xs text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Add Feature
                    </button>
                  </div>

                  <div data-lenis-prevent className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                    {features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="e.g. Clear transparent barrel for fluid inspection"
                          value={feat}
                          onChange={(e) => handleFeatureChange(fIdx, e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs outline-none focus:border-emerald-400"
                        />
                        <button
                          type="button"
                          onClick={() => removeFeatureRow(fIdx)}
                          className="p-2 text-rose-400 hover:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold uppercase tracking-widest shadow-lg shadow-emerald-900/40 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : editingProductId ? (
                      "Save Changes"
                    ) : (
                      "Publish Product"
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CONFIRM DELETE MODAL */}
      <AnimatePresence>
        {productToDelete && (
          <div data-lenis-prevent className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-slate-900 border border-rose-500/30 rounded-3xl w-full max-w-md p-6 md:p-8 shadow-2xl relative text-slate-100"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Delete Product?
              </h3>
              
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Are you sure you want to permanently delete <strong className="text-white font-semibold">"{productToDelete.name}"</strong>? This product will be immediately removed from the catalog.
              </p>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setProductToDelete(null)}
                  disabled={deleting}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={confirmDeleteProduct}
                  disabled={deleting}
                  className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold uppercase tracking-widest shadow-lg shadow-rose-950/50 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {deleting ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      Confirm Delete
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
