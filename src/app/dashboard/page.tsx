'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  AlertCircle,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Zap,
  Activity,
  Globe,
  Plus,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Bot
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { getDashboardStats, getRecentActivities, getActiveWorkflows, getUserApps } from './actions';
import Link from 'next/link';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function DashboardOverview() {
  const [stats, setStats] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [appsList, setAppsList] = useState<any[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [onboarding, setOnboarding] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [s, a, w, userApps] = await Promise.all([
          getDashboardStats(),
          getRecentActivities(),
          getActiveWorkflows(),
          getUserApps()
        ]);
        
        if (s) {
          setOnboarding(s.appCount === 0);
          setStats([
            { label: "Total Sent", value: s.totalSent, change: "+0%", trend: "up", icon: <Mail className="w-5 h-5 text-indigo-400" /> },
            { label: "Total Signals", value: s.totalEvents, change: "+0%", trend: "up", icon: <Activity className="w-5 h-5 text-emerald-400" /> },
            { label: "Active Rules", value: s.activeWorkflows, change: "+0%", trend: "up", icon: <Zap className="w-5 h-5 text-blue-400" /> },
            { label: "Failed", value: s.failedEmails, change: "-0", trend: "up", icon: <AlertCircle className="w-5 h-5 text-red-500" /> },
          ]);
        }
        if (a) setActivities(a);
        if (w) setWorkflows(w);
        if (userApps) setAppsList(userApps);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const chartData = {
    labels: ['Jun 1', 'Jun 2', 'Jun 3', 'Jun 4', 'Jun 5', 'Jun 6', 'Jun 7'],
    datasets: [
      {
        label: 'Emails Sent',
        data: [0, 0, 0, 0, 0, 0, stats[0]?.value || 0],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHitRadius: 20,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f172a',
        titleColor: '#f8fafc',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#64748b', font: { size: 10 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b', font: { size: 10 } }
      },
    },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (onboarding) {
    return (
      <div className="flex flex-col items-center justify-center mt-10 max-w-4xl mx-auto text-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-20 h-20 bg-primary/20 rounded-[2rem] flex items-center justify-center mb-8 border border-primary/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]"
        >
          <Sparkles className="text-primary w-10 h-10 animate-pulse" />
        </motion.div>
        
        <h1 className="text-4xl font-bold font-heading mb-4 gradient-text">Initialize Your Nerve Center</h1>
        <p className="text-text-muted text-lg mb-12 max-w-2xl">
          Welcome to MailMind AI. Your neural connection is active, but your brand protocols haven&apos;t been established yet. Follow the steps below to begin.
        </p>

        <div className="grid md:grid-cols-2 gap-6 w-full">
          <Link href="/dashboard/apps/new" className="group">
            <div className="card-beast-v2 p-8 h-full glass-ultra border-white/10 hover:border-primary transition-all text-left flex flex-col">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="text-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Connect Website</h3>
              <p className="text-text-muted text-sm mb-6 flex-1">Register your client&apos;s domain to generate unique API keys and start tracking behavior.</p>
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                Initialize Domain <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          <Link href="/dashboard/settings/smtp" className="group">
            <div className="card-beast-v2 p-8 h-full glass-ultra border-white/10 hover:border-emerald-500 transition-all text-left flex flex-col">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="text-emerald-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">SMTP Config</h3>
              <p className="text-text-muted text-sm mb-6 flex-1">Plug in your brand&apos;s delivery credentials so our AI can dispatch emails under your identity.</p>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                Secure Delivery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          <div className="md:col-span-2 group">
            <div className="card-beast-v2 p-8 glass-ultra border-white/10 border-dashed hover:border-indigo-400 transition-all text-left flex items-center gap-8">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Bot className="text-indigo-400 w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-1 italic">Why connect?</h3>
                <p className="text-text-muted text-sm italic">MailMind AI requires a bridge to your customer interactions. Once connected, your dashboard will come alive with real-time neural signals and automated orchestrations.</p>
              </div>
              <Plus className="w-6 h-6 text-indigo-400/50 group-hover:rotate-90 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-primary/30 transition-colors">
                {stat.icon}
              </div>
              <button className="text-text-muted hover:text-white transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-text-muted text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold font-heading">{stat.value}</h3>
              <span className={`text-xs font-bold flex items-center gap-0.5 ${
                stat.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Vercel-Like Connected Projects Hub */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold font-heading">Connected Projects</h3>
            <Link href="/dashboard/apps/new" className="btn-ultra btn-ultra-primary py-2 px-4 text-xs">
              <Plus className="w-4 h-4 mr-2" /> Connect New
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {appsList.length > 0 ? appsList.map((app, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card-beast-v2 p-6 glass-ultra border-white/10 hover:border-primary/50 transition-all flex flex-col group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-white/5 shadow-inner">
                      <Globe className="text-indigo-400 w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg leading-none mb-1">{app.name}</h4>
                      <a href={app.domain} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 hover:underline inline-flex items-center gap-1">
                        {app.domain.replace('https://', '')} <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981] animate-pulse" />
                </div>

                <div className="mt-auto space-y-4">
                  <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1">API Key</p>
                      <code className="text-emerald-400 text-xs font-mono">{app.apiKey}</code>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(app.apiKey)}
                      className="text-[10px] font-bold text-slate-400 hover:text-white px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-md transition-colors"
                    >
                      {copiedKey === app.apiKey ? 'COPIED!' : 'COPY'}
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex gap-4">
                      <div className="text-xs">
                        <span className="text-white font-bold">{workflows.filter((w: any) => w.appId === app.id).length}</span>
                        <span className="text-slate-500 ml-1">Automations</span>
                      </div>
                    </div>
                    <button className="text-xs font-bold text-primary hover:text-indigo-300 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Insights <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-2 p-12 text-center card-beast-v2 glass-ultra border-dashed border-white/10">
                <Globe className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-sm">No connected projects found.</p>
              </div>
            )}
          </div>
        </div>

        <div className="card-beast-v2 p-8 flex flex-col glass-ultra border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold font-heading">Global Signals</h3>
            <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase rounded-md border border-emerald-500/20 tracking-widest">Live</span>
          </div>
          <div className="space-y-6">
            {activities.length > 0 ? activities.map((activity, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10 mt-1">
                  <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-white mb-0.5">{activity.target}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                    <span className="text-indigo-400">{activity.projectName || 'System'}</span> &bull; {activity.time}
                  </p>
                </div>
              </div>
            )) : (
              <div className="text-center py-10">
                <p className="text-xs text-text-muted italic">Awaiting incoming signals...</p>
              </div>
            )}
          </div>
          <Link href="/dashboard/analytics" className="mt-auto w-full py-4 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-400 hover:text-white hover:bg-white/10 transition-all text-center block uppercase tracking-widest">
            View All Logs
          </Link>
        </div>
      </div>
    </div>
  );
}
