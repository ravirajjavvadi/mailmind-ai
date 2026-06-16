'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, Mail, Server, Key, Loader2, Info } from 'lucide-react';
import { getSmtpConfig, saveSmtpConfig } from '../../actions';
import { useRouter } from 'next/navigation';

export default function SMTPConfigPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    smtpPass: ''
  });

  useEffect(() => {
    async function loadConfig() {
      const config = await getSmtpConfig();
      if (config && config.smtpHost) {
        setFormData({
          smtpHost: config.smtpHost,
          smtpPort: config.smtpPort || 587,
          smtpUser: config.smtpUser || '',
          smtpPass: config.smtpPass || ''
        });
      }
      setLoading(false);
    }
    loadConfig();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSmtpConfig(formData);
      alert("SMTP Configuration saved successfully!");
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      alert("Failed to save SMTP config.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <div className="mb-10 text-center">
        <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
          <ShieldCheck className="text-emerald-500 w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold font-heading mb-4 gradient-text">Configure SMTP Delivery</h1>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          Provide your sending credentials. MailMind AI uses these to dispatch dynamic emails directly from your brand's identity.
        </p>
      </div>

      <div className="card-beast-v2 p-8 glass-ultra border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-indigo-500" />
        
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex gap-4 mb-8">
          <Info className="text-emerald-400 w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <h4 className="text-emerald-400 font-bold mb-1">Important: Use App Passwords</h4>
            <p className="text-slate-300">If you are using Gmail, do not use your personal account password. Please generate an <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noreferrer" className="text-emerald-400 underline">App Password</a> to ensure strict security.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">SMTP Host</label>
              <div className="relative">
                <Server className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  required
                  value={formData.smtpHost}
                  onChange={(e) => setFormData({...formData, smtpHost: e.target.value})}
                  placeholder="e.g. smtp.gmail.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">SMTP Port</label>
              <div className="relative">
                <Server className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  required
                  type="number"
                  value={formData.smtpPort}
                  onChange={(e) => setFormData({...formData, smtpPort: parseInt(e.target.value)})}
                  placeholder="587"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-300">SMTP Username (Email)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  required
                  type="email"
                  value={formData.smtpUser}
                  onChange={(e) => setFormData({...formData, smtpUser: e.target.value})}
                  placeholder="hello@yourbrand.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-300">SMTP Password</label>
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  required
                  type="password"
                  value={formData.smtpPass}
                  onChange={(e) => setFormData({...formData, smtpPass: e.target.value})}
                  placeholder="Enter App Password"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>
          </div>

          <button 
            disabled={saving}
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 mt-8 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Secure Configuration'}
          </button>
        </form>
      </div>
    </div>
  );
}
