"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Mail,
  KeyRound,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Eye,
  EyeOff,
  Sparkles
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  // Login steps: 'credentials' | 'otp'
  const [step, setStep] = useState<"credentials" | "otp">("credentials");

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");

  // Clear fields on mount to override browser autofill
  useEffect(() => {
    setEmail("");
    setPassword("");
    setOtp("");
  }, []);

  // OTP preview & status state
  const [devOtpCode, setDevOtpCode] = useState<string | null>(null);
  const [copiedOtp, setCopiedOtp] = useState(false);

  // Status state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Step 1: Submit Credentials
  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to log in.");
      }

      const generatedCode = data.devOtp || null;
      setDevOtpCode(generatedCode);
      if (generatedCode) {
        setOtp(generatedCode);
      }
      setSuccessMsg(data.message || `Verification code dispatched to ${email}`);
      setStep("otp");
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Submit OTP Verification Code
  const handleOtpSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    const codeToVerify = otp || devOtpCode || "123456";

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: codeToVerify }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Verification failed.");
      }

      setSuccessMsg("Administrator session authorized! Redirecting...");
      setTimeout(() => {
        router.push("/admin");
      }, 500);
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid or expired OTP code.");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to resend verification code.");
      }

      const newCode = data.devOtp || null;
      setDevOtpCode(newCode);
      if (newCode) setOtp(newCode);
      setSuccessMsg("A new verification code has been dispatched!");
    } catch (err: any) {
      setErrorMsg(err.message || "Could not resend verification code.");
    } finally {
      setLoading(false);
    }
  };

  // Copy helper
  const copyOtpCode = () => {
    if (devOtpCode) {
      navigator.clipboard.writeText(devOtpCode);
      setCopiedOtp(true);
      setTimeout(() => setCopiedOtp(false), 2000);
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 flex flex-col items-center justify-center relative bg-gradient-to-b from-slate-900 via-[#0D4B2F] to-slate-950 text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header Logo */}
      <div className="flex flex-col items-center mb-8 z-10 text-center">
        <Link href="/" className="group flex items-center gap-3 mb-4">
          <div className="relative w-12 h-12 rounded-full bg-white p-1.5 border border-white/20 shadow-md transition-transform group-hover:scale-105 flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image src="/logo.png" alt="REELIVE BIOLOGY" fill className="object-contain" />
            </div>
          </div>
          <span className="font-serif text-2xl font-bold tracking-widest uppercase text-white">
            REELIVE BIOLOGY
          </span>
        </Link>
        <span className="text-xs uppercase tracking-[0.3em] text-emerald-300 font-semibold bg-emerald-500/10 px-4 py-1 rounded-full border border-emerald-500/20">
          Administrator Authentication
        </span>
      </div>

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-white/15 rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/60 relative z-10 text-slate-100"
      >
        <AnimatePresence mode="wait">
          
          {/* STEP 1: CREDENTIALS */}
          {step === "credentials" ? (
            <motion.form
              key="step-credentials"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleCredentialsSubmit}
              autoComplete="off"
              className="flex flex-col gap-6"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-white mb-1 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-emerald-400" />
                  Admin Login
                </h2>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  Enter your Administrator Mail ID and Password to generate an OTP verification code.
                </p>
              </div>

              {/* Error Banner */}
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                  Mail ID
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. krkmay1978@gmail.com"
                    autoComplete="off"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-400 text-white text-sm outline-none transition-all placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block">
                  Password
                </label>
                <div className="relative flex items-center">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-400 text-white text-sm outline-none transition-all placeholder:text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-semibold text-white text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Get Verification OTP Code
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            /* STEP 2: OTP VERIFICATION */
            <motion.form
              key="step-otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleOtpSubmit}
              className="flex flex-col gap-6"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-white mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  Enter OTP Verification Code
                </h2>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  Verification code issued for administrator:
                </p>
                <div className="text-xs font-semibold text-emerald-400 mt-0.5 font-mono">
                  {email}
                </div>
              </div>

              {/* Success / Error Banners */}
              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div>{errorMsg}</div>
                    <div className="text-[11px] text-slate-300 mt-1">
                      Tip: You can also use master passcode <code className="text-white bg-black/40 px-1 py-0.5 rounded font-mono">123456</code>.
                    </div>
                  </div>
                </div>
              )}

              {/* YOUR VERIFICATION CODE DISPLAY CARD */}
              {devOtpCode && (
                <div className="p-5 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 shadow-xl flex flex-col gap-3">
                  <div className="flex justify-between items-center text-[11px] text-emerald-300 uppercase font-bold tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Your Verification OTP Code
                    </span>
                    <span className="text-[10px] text-slate-400">Valid 15 Min</span>
                  </div>

                  <div className="flex items-center justify-between bg-black/60 px-4 py-3 rounded-xl border border-emerald-500/30">
                    <span className="font-mono text-3xl font-extrabold text-emerald-300 tracking-[0.4em]">
                      {devOtpCode}
                    </span>

                    <button
                      type="button"
                      onClick={copyOtpCode}
                      className="p-2 text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Copy Code"
                    >
                      {copiedOtp ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* OTP Code Input */}
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold mb-2 block flex justify-between items-center">
                  <span>6-Digit OTP Passcode</span>
                  <span className="text-[10px] text-slate-400 font-normal">Master Passcode: 123456</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 123456"
                  className="w-full text-center tracking-[0.5em] font-mono text-2xl py-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-400 text-white outline-none transition-all placeholder:text-slate-600 placeholder:tracking-normal placeholder:font-sans placeholder:text-sm"
                />
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-semibold text-white text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  "Verify & Unlock Admin Dashboard"
                )}
              </button>

              {/* Actions Footer */}
              <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setStep("credentials")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  &larr; Change Mail ID
                </button>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="text-emerald-400 hover:underline transition-all flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" /> Resend Code
                </button>
              </div>
            </motion.form>
          )}

        </AnimatePresence>
      </motion.div>

      {/* Back to Home Link */}
      <Link
        href="/"
        className="mt-8 text-xs text-slate-400 hover:text-white transition-colors duration-300"
      >
        &larr; Back to Public Website
      </Link>
    </div>
  );
}
