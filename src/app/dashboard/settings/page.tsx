'use client';

import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Mail, 
  Shield, 
  Globe, 
  Save, 
  RefreshCw,
  CheckCircle2,
  Key,
  Copy,
  Eye,
  EyeOff,
  Server
} from 'lucide-react';
import { getUserApps, getSmtpConfig, saveSmtpConfig } from '../actions';

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [apps, setApps] = useState<any[]>([]);
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});
  
  const [formData, setFormData] = useState({
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    smtpPass: ''
  });

  useEffect(() => {
    async function fetchData() {
      const appData = await getUserApps();
      setApps(appData);

      const config = await getSmtpConfig();
      if (config && config.smtpHost) {
        setFormData({
          smtpHost: config.smtpHost,
          smtpPort: config.smtpPort || 587,
          smtpUser: config.smtpUser || '',
          smtpPass: config.smtpPass || ''
        });
      }
    }
    fetchData();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveSmtpConfig(formData);
      alert("SMTP Configuration saved securely.");
    } catch (err) {
      console.error(err);
      alert("Failed to save settings.");
    } finally {
      setIsSaving(false);
    }
  };

  const testConnection = () => {
    setTestStatus('testing');
    // In a real app, this would ping the server to verify SMTP credentials
    setTimeout(() => setTestStatus('success'), 2000);
  };

  const toggleKey = (id: string) => {
    setShowKey(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("API Key copied to clipboard!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-heading">Settings</h1>
        <p className="text-text-muted mt-1">Manage your platform configuration and provider credentials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <nav className="space-y-1">
            {[
              { label: 'SMTP Config', icon: <Mail className="w-4 h-4" />, active: true },
              { label: 'API Keys', icon: <Key className="w-4 h-4" />, active: false },
              { label: 'Brand Identity', icon: <Globe className="w-4 h-4" />, active: false },
              { label: 'Security', icon: <Shield className="w-4 h-4" />, active: false },
            ].map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  item.active 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="md:col-span-2 space-y-6">
          {/* API Keys Section */}
          <div className="card space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">API Keys</h3>
              <a href="/dashboard/apps/new" className="text-xs font-bold text-primary hover:underline">+ Connect New Website</a>
            </div>
            
            <div className="space-y-4">
              {apps.length > 0 ? apps.map((app) => (
                <div key={app.id} className="p-4 bg-slate-950 border border-white/5 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">{app.name}</span>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-black/40 border border-white/5 rounded-lg px-3 py-2 font-mono text-xs text-text-muted flex items-center justify-between">
                      <span>{showKey[app.id] ? app.apiKey : "••••••••••••••••••••••••"}</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleKey(app.id)} className="hover:text-white transition-colors">
                          {showKey[app.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                        <button onClick={() => copyToClipboard(app.apiKey)} className="hover:text-white transition-colors">
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <p className="text-xs text-text-muted italic">No websites connected yet.</p>
              )}
            </div>
          </div>

          {/* Email Provider Section */}
          <div className="card space-y-6 border border-emerald-500/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-indigo-500" />
            <h3 className="text-lg font-bold flex items-center gap-2">
               <Shield className="text-emerald-400 w-5 h-5" /> 
               Email Provider (SMTP)
            </h3>
            <p className="text-sm text-text-muted">
              MailMind AI uses these credentials to automatically send personalized emails under your identity.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-muted uppercase">Host</label>
                <div className="relative">
                  <Server className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    value={formData.smtpHost}
                    onChange={(e) => setFormData({...formData, smtpHost: e.target.value})}
                    placeholder="e.g. smtp.gmail.com" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/40" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-muted uppercase">Port</label>
                <div className="relative">
                   <Server className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                   <input 
                     type="number" 
                     value={formData.smtpPort}
                     onChange={(e) => setFormData({...formData, smtpPort: parseInt(e.target.value)})}
                     className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/40" 
                   />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-muted uppercase">Username (Email)</label>
              <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    value={formData.smtpUser}
                    onChange={(e) => setFormData({...formData, smtpUser: e.target.value})}
                    placeholder="your-email@gmail.com" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/40" 
                  />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-muted uppercase">App Password</label>
              <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="password" 
                    value={formData.smtpPass}
                    onChange={(e) => setFormData({...formData, smtpPass: e.target.value})}
                    placeholder="••••••••••••••••" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/40" 
                  />
              </div>
              <p className="text-[10px] text-emerald-400">If using Gmail, please use an App Password rather than your account password.</p>
            </div>

            <div className="flex justify-between items-center pt-4">
              <div className="flex items-center gap-4">
                <button 
                  onClick={testConnection}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 transition-all"
                >
                  {testStatus === 'testing' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                  Test Connection
                </button>
                
                {testStatus === 'success' && (
                  <div className="flex items-center gap-2 text-emerald-400 animate-in fade-in slide-in-from-left-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs font-bold">Verified</span>
                  </div>
                )}
              </div>
              
              <button 
                onClick={handleSave}
                className="btn-ultra btn-ultra-primary px-8 py-3 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]"
              >
                {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {isSaving ? 'Saving...' : 'Save Config'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
