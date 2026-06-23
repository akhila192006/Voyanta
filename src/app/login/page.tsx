"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Compass, Mail, Lock, ArrowLeft, Sparkles, AlertCircle } from "lucide-react";
import { loginUser } from "../../lib/data";
import StarsBackground from "../../components/StarsBackground";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Simulate luxury verification delays
    setTimeout(() => {
      const user = loginUser(email, password);
      if (user) {
        router.push("/");
      } else {
        setError("Invalid email address or password. Please try again.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-slate-100 font-sans relative overflow-hidden justify-center items-center px-6">
      {/* 3D Nebula background */}
      <StarsBackground />

      {/* Ambient background glows */}
      <div className="absolute top-[25%] left-[20%] w-[250px] aspect-square rounded-full bg-blue-500/10 blur-3xl -z-10" />
      <div className="absolute bottom-[25%] right-[20%] w-[300px] aspect-square rounded-full bg-indigo-500/10 blur-3xl -z-10" />

      {/* Floating Back Button */}
      <Link
        href="/"
        className="absolute top-8 left-8 inline-flex items-center gap-2 text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-slate-900/40 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-[0_30px_70px_rgba(0,0,0,0.7)] space-y-6"
      >
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[9px] font-black tracking-widest text-amber-400 bg-amber-500/5 border border-amber-500/15 uppercase">
            <Sparkles className="w-2.5 h-2.5 text-amber-400 animate-pulse" />
            Customer Portal
          </span>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Access Your <span className="bg-gradient-to-r from-amber-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Voyanta Journey</span>
          </h2>
          <p className="text-xs text-slate-450 font-light">
            Log in to manage bookings, inquiries, and view travel history.
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2.5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 placeholder-slate-655 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-[10px] font-bold text-slate-400 uppercase">
                Password
              </label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 placeholder-slate-655 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/10 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                <span>Verifying Credentials...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-white/[0.06] text-xs font-light text-slate-450">
          New to Voyanta?{" "}
          <Link href="/signup" className="text-blue-400 font-medium hover:underline">
            Create an account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
