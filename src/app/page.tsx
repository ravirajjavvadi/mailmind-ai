'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Mail, 
  Bot, 
  Zap, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  Globe,
  Plus,
  Sparkles,
  Shield,
  Send,
  Cpu
} from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const features = [
    {
      icon: <Cpu className="w-8 h-8 text-indigo-400" />,
      title: "AI Neural Core",
      description: "Proprietary Llama 3.3 models fine-tuned for high-conversion email orchestration."
    },
    {
      icon: <Zap className="w-8 h-8 text-emerald-400" />,
      title: "Quantum Flows",
      description: "Infinite automation possibilities with real-time signal processing and adaptive logic."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-400" />,
      title: "Enterprise Shield",
      description: "Military-grade encryption and 100% reliable multi-provider SMTP synchronization."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-purple-400" />,
      title: "Neural Analytics",
      description: "Deep-learning driven insights into user behavior and campaign performance."
    }
  ];

  return (
    <div className="min-h-screen relative bg-[#020306] selection:bg-primary/40 selection:text-white">
      {/* Mesh Background */}
      <div className="mesh-container">
        <div className="mesh-ball mesh-1" />
        <div className="mesh-ball mesh-2" />
        <div className="mesh-ball mesh-3" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[100] glass-ultra px-10 py-5 flex items-center justify-between rounded-[2rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ rotate: 180 }}
            className="w-12 h-12 bg-gradient-to-br from-primary via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.4)]"
          >
            <Mail className="text-white w-7 h-7" />
          </motion.div>
          <span className="text-3xl font-black font-heading tracking-tight beast-text-ultra">MailMind</span>
        </div>
        <div className="hidden lg:flex items-center gap-12 text-xs font-bold uppercase tracking-widest text-slate-400">
          <Link href="#features" className="hover:text-white transition-all hover:tracking-[0.2em]">Features</Link>
          <Link href="#templates" className="hover:text-white transition-all hover:tracking-[0.2em]">Templates</Link>
          <Link href="#pricing" className="hover:text-white transition-all hover:tracking-[0.2em]">Pricing</Link>
          <Link href="/dashboard" className="btn-ultra btn-ultra-primary spectral-glow">
            Initialize Core
            <Sparkles className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-40 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center relative min-h-[70vh] flex flex-col justify-center"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-4 bg-white/[0.05] px-6 py-2.5 rounded-full border border-white/10 mx-auto mb-12 text-[10px] font-black text-primary tracking-[0.4em] uppercase shadow-2xl backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_#6366f1] animate-pulse" />
            Vanguard Edition 2026
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.95] tracking-tighter beast-text-ultra">
            NEURAL<br />
            <span className="gradient-text">ENGINES.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed font-semibold tracking-tight">
            The world&apos;s first AI orchestrator built for the 
            invisible automation of high-impact communication.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/dashboard" className="btn-ultra btn-ultra-primary px-12 py-5 text-xl shadow-[0_0_60px_rgba(99,102,241,0.4)]">
              Launch Platform
              <Send className="w-5 h-5" />
            </Link>
            <Link href="#preview" className="btn-ultra glass-ultra px-12 py-5 text-xl border-white/20 hover:bg-white/5">
              Protocol Demo
            </Link>
          </div>
        </motion.div>

        {/* Floating Modules Display */}
        <div className="mt-64 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-beast-v2 shimmer group cursor-pointer"
            >
              <div className="w-20 h-20 bg-white/[0.03] rounded-3xl flex items-center justify-center mb-10 border border-white/10 group-hover:border-primary/50 transition-all shadow-2xl group-hover:shadow-primary/20 group-hover:rotate-6">
                {feature.icon}
              </div>
              <h3 className="text-3xl font-black mb-6 font-heading tracking-tight group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dashboard Hologram Section */}
        <section id="preview" className="mt-80 w-full max-w-6xl text-center relative">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[200%] h-[500px] bg-primary/20 blur-[150px] opacity-20 pointer-events-none" />
          <h2 className="text-6xl md:text-8xl font-black mb-24 tracking-tighter beast-text-ultra">COMMAND CENTER</h2>
          <motion.div 
            initial={{ rotateX: 20, scale: 0.8, opacity: 0 }}
            whileInView={{ rotateX: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="perspective-[2000px]"
          >
            <div className="glass-ultra p-4 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/10 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-emerald-500 rounded-[3rem] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
              <div className="bg-black/90 rounded-[2.5rem] overflow-hidden border border-white/5">
                 <div className="h-16 bg-white/[0.02] flex items-center px-10 gap-4 border-b border-white/5">
                    <div className="flex gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-red-500/20 border border-red-500/40" />
                      <div className="w-4 h-4 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                      <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500/40" />
                    </div>
                    <span className="flex-1 text-[12px] font-black text-white/30 tracking-[0.5em] uppercase">MailMind AI • Satellite Core 1.0</span>
                 </div>
                 <div className="p-8 md:p-16 grid grid-cols-1 md:grid-cols-4 gap-8">
                   {/* Mock Sidebar */}
                   <div className="hidden md:flex flex-col gap-6 py-4">
                     {[
                       { icon: <BarChart3 className="w-5 h-5" />, label: "Overview" },
                       { icon: <Zap className="w-5 h-5" />, label: "Automations" },
                       { icon: <Bot className="w-5 h-5" />, label: "AI Neural Core" },
                       { icon: <Shield className="w-5 h-5" />, label: "Security" },
                       { icon: <Globe className="w-5 h-5" />, label: "API Integrations" }
                     ].map((item, i) => (
                       <div key={i} className={`flex items-center gap-4 px-4 py-3 rounded-xl ${i === 0 ? 'bg-primary/20 text-primary border border-primary/20' : 'text-white/40'}`}>
                         {item.icon}
                         <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                       </div>
                     ))}
                   </div>

                   {/* Mock Main Content */}
                   <div className="md:col-span-3 space-y-8">
                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                       {[
                         { label: "Emails Delivered", value: "842.1k", change: "+12.4%" },
                         { label: "AI Efficiency", value: "99.8%", change: "Stable" },
                         { label: "Active Signals", value: "14,029", change: "+2.1k" }
                       ].map((stat, i) => (
                         <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                           <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2">{stat.label}</p>
                           <h4 className="text-2xl font-black text-white mb-1 tracking-tighter">{stat.value}</h4>
                           <span className="text-[10px] font-bold text-emerald-400">{stat.change}</span>
                         </div>
                       ))}
                     </div>
                     
                     <div className="h-64 rounded-3xl bg-white/[0.03] border border-white/5 p-8 relative overflow-hidden group/chart">
                       <div className="flex justify-between items-start mb-6">
                         <div>
                           <h5 className="text-sm font-bold text-white/60 mb-1">Growth Index</h5>
                           <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Neural Signal Processing</p>
                         </div>
                         <div className="flex gap-2">
                           {[20, 40, 30, 70, 50, 90, 80].map((h, i) => (
                             <div key={i} className="w-1.5 bg-primary/40 rounded-full transition-all group-hover/chart:bg-primary/80" style={{ height: `${h}%` }} />
                           ))}
                         </div>
                       </div>
                       <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary/10 to-transparent" />
                       {/* SVG Path Mockup */}
                       <svg className="absolute bottom-0 left-0 w-full h-full p-4 opacity-50" preserveAspectRatio="none">
                         <path d="M0 80 Q 100 40 200 60 T 400 20 T 600 50 T 800 10 T 1000 30" fill="none" stroke="url(#gradient)" strokeWidth="4" />
                         <defs>
                           <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                             <stop offset="0%" stopColor="#6366f1" />
                             <stop offset="100%" stopColor="#f472b6" />
                           </linearGradient>
                         </defs>
                       </svg>
                     </div>
                   </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Call to Action: The beast finale */}
        <section className="mt-80 w-full mb-40">
           <div className="card-beast-v2 p-24 text-center border-primary/30 relative group overflow-hidden">
             <div className="absolute top-0 right-0 -mr-60 -mt-60 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[200px] animate-pulse" />
             <div className="absolute bottom-0 left-0 -ml-60 -mb-60 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[200px] animate-pulse" />
             
             <h2 className="text-6xl md:text-[9rem] font-black mb-12 tracking-tighter beast-text-ultra leading-none">JOIN THE<br />FUTURE.</h2>
             <p className="text-2xl text-slate-400 mb-20 max-w-3xl mx-auto font-semibold leading-relaxed">
               The threshold has been crossed. Secure your position in the next 
               generation of AI-powered organizational intelligence.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-10">
               <Link href="/dashboard" className="btn-ultra btn-ultra-primary px-20 py-8 text-2xl spectral-glow">Start Initializing</Link>
               <Link href="#docs" className="btn-ultra glass-ultra px-20 py-8 text-2xl border-white/20">Protocol Specs</Link>
             </div>
           </div>
        </section>
      </main>

      {/* Ultra Footer */}
      <footer className="px-12 py-24 bg-black border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
               <Mail className="text-white w-7 h-7" />
            </div>
            <span className="text-4xl font-black font-heading beast-text-ultra tracking-tighter">MailMind</span>
          </div>
          <div className="flex gap-20 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">
            <Link href="#" className="hover:text-white transition-all">Twitter</Link>
            <Link href="#" className="hover:text-white transition-all">GitHub</Link>
            <Link href="#" className="hover:text-white transition-all">Protocol</Link>
          </div>
          <p className="text-[10px] font-bold text-slate-600 tracking-[0.5em] uppercase">
            &copy; 2026 MailMind AI Platforms. All Protocol Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
