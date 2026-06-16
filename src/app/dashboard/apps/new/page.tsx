'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Globe, Shield, ArrowRight, Loader2, CheckCircle2, Code2, Terminal } from 'lucide-react';
import { registerApp } from '../../actions';

export default function NewAppPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerApp(name, domain);
      if (!res.success) {
        alert("Failed to register app: " + res.error);
        return;
      }
      setApiKey(res.app!.apiKey);
      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      alert("Failed to register app. Please ensure your database is connected and try again. Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-4xl mx-auto mt-10">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
              <CheckCircle2 className="text-emerald-500 w-10 h-10" />
            </div>
          </div>
          <h1 className="text-4xl font-bold font-heading mb-4 gradient-text">Domain Protocol Active</h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Your website has been added to the MailMind AI neural network. Follow the instructions below to complete the bridge.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="card-beast-v2 p-8 glass-ultra border-emerald-500/30 bg-emerald-500/[0.01]">
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="text-emerald-400 w-5 h-5" />
                <h3 className="font-bold uppercase tracking-widest text-xs">Neural API Key</h3>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-white/10 flex items-center justify-between group">
                <code className="text-emerald-400 font-mono text-lg">{apiKey}</code>
                <button 
                  onClick={() => navigator.clipboard.writeText(apiKey)}
                  className="text-xs font-bold text-slate-500 hover:text-white transition-colors"
                >
                  COPY HOST KEY
                </button>
              </div>
            </div>

            <div className="card-beast-v2 p-8 glass border-white/5">
              <h4 className="font-bold mb-4">How it works:</h4>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary flex-shrink-0">1</div>
                  <p className="text-sm text-text-muted">Embedding the script (right) sends user &ldquo;Signals&rdquo; to our AI engine.</p>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary flex-shrink-0">2</div>
                  <p className="text-sm text-text-muted">A signal trigger (like an email signup) wakes up the corresponding Workflow.</p>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary flex-shrink-0">3</div>
                  <p className="text-sm text-text-muted">The AI uses your **SMTP Credentials** to send a customized email auto-magically.</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="card-beast-v2 p-8 glass-ultra border-primary/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Code2 className="text-primary w-5 h-5" />
                <h3 className="font-bold uppercase tracking-widest text-xs">Installation Snippet</h3>
              </div>
            </div>
            <p className="text-sm text-text-muted mb-4 leading-relaxed">
              Copy and paste this script into the <code>&lt;head&gt;</code> of your website index file.
            </p>
            <pre className="bg-slate-950 p-6 rounded-2xl border border-white/10 overflow-x-auto mb-6">
              <code className="text-[11px] text-indigo-300 leading-relaxed">
{`<script src="https://mailmind.ai/sdk/sniper.js" 
  data-api-key="${apiKey}"
  data-auto-track="true">
</script>`}
              </code>
            </pre>
            <button 
              onClick={() => router.push('/dashboard')}
              className="btn-ultra btn-ultra-primary w-full py-4 flex items-center justify-center gap-2"
            >
              Enter Dashboard
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold font-heading mb-2">Connect New Website</h1>
        <p className="text-text-muted">Register your domain to start automating your communication.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Website Name</label>
            <input 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Sarathi Admin, Portfolio"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Base Domain URL</label>
            <div className="relative">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                required
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="https://example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <button 
            disabled={loading}
            className="btn-ultra btn-ultra-primary w-full py-4 group flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Initialize Connectivity
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="space-y-6">
          <div className="card-beast-v2 p-8 glass border-white/5 bg-white/[0.01]">
            <h3 className="font-bold text-indigo-400 mb-4 flex items-center gap-2 italic">
              <Code2 className="w-4 h-4" />
              The Bridge Logic
            </h3>
            <p className="text-xs text-text-muted leading-relaxed mb-6">
              When you connecting a website, MailMind AI generates a unique **Handshake Key**. This key is embedded in your site via a small script.
            </p>
            <div className="flex gap-4 items-start p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
               <Shield className="text-indigo-400 w-5 h-5 flex-shrink-0 mt-1" />
               <p className="text-[10px] text-slate-300 italic">
                 Customization is done via **Workflows**. You decide which events trigger which AI templates. The email is then sent using your **Personal SMTP Settings**.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
