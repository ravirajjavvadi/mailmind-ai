'use client';

import { signIn } from "next-auth/react";
import { Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#020306] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[150px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="card-beast-v2 p-10 glass-ultra border-white/10 text-center">
          <div className="flex justify-center mb-10">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 rotate-12">
              <Mail className="text-white w-9 h-9" />
            </div>
          </div>
          
          <h1 className="text-4xl font-black font-heading mb-4 beast-text-ultra tracking-tighter uppercase">Protocol Access</h1>
          <p className="text-slate-500 mb-12 font-bold tracking-widest text-[10px] uppercase">Initialize Neural Connection</p>

          <button 
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="btn-ultra btn-ultra-primary w-full py-5 mb-6 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 flex items-center justify-center gap-3">
              Authorize via Google
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <div className="flex items-center justify-center gap-2 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] mt-8">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            SECURE ENTERPRISE AUTHENTICATION
          </div>
        </div>
      </motion.div>
    </div>
  );
}
