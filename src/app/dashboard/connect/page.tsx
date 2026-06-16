'use client';

import React from 'react';
import { Globe, Code2, Link as LinkIcon, Database, Terminal, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ConnectionGuidePage() {
  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold font-heading mb-4 gradient-text">Website Connectivity Guide</h1>
        <p className="text-text-muted text-lg">Follow these steps to bridge your client&apos;s website with MailMind AI.</p>
      </div>

      <div className="space-y-8">
        {/* Step 1 */}
        <section className="card-beast-v2 p-8 glass border-white/10 group hover:border-primary/50 transition-all">
          <div className="flex gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Globe className="text-primary w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-primary font-bold font-heading tracking-widest text-xs uppercase">Step 01</span>
                <h2 className="text-2xl font-bold">Register Domain</h2>
              </div>
              <p className="text-text-muted mb-4">Initialize the connection by registering your client&apos;s base URL in the dashboard.</p>
              <Link href="/dashboard/apps/new" className="text-primary hover:underline flex items-center gap-2 font-medium">
                Connect your first domain <LinkIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Step 2 */}
        <section className="card-beast-v2 p-8 glass border-white/10 group hover:border-indigo-500/50 transition-all">
          <div className="flex gap-6">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Code2 className="text-indigo-400 w-7 h-7" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-indigo-400 font-bold font-heading tracking-widest text-xs uppercase">Step 02</span>
                <h2 className="text-2xl font-bold">Embed Sniper Script</h2>
              </div>
              <p className="text-text-muted mb-6">Add this lightweight tracking script to the <code>&lt;head&gt;</code> of your website. This script captures user behavior and transmits it to our AI engine.</p>
              
              <div className="relative group/code">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-indigo-500 rounded-xl opacity-0 group-hover/code:opacity-20 transition-opacity" />
                <pre className="relative bg-slate-950 p-6 rounded-xl border border-white/10 overflow-x-auto">
                  <code className="text-xs text-indigo-300 leading-relaxed font-mono">
{`<script src="https://mailmind.ai/sdk/sniper.js" 
  data-api-key="YOUR_API_KEY_HERE"
  data-auto-track="true">
</script>`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Step 3 */}
        <section className="card-beast-v2 p-8 glass border-white/10 group hover:border-emerald-500/50 transition-all">
          <div className="flex gap-6">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Database className="text-emerald-400 w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-emerald-400 font-bold font-heading tracking-widest text-xs uppercase">Step 03</span>
                <h2 className="text-2xl font-bold">Configure Workflows</h2>
              </div>
              <p className="text-text-muted mb-4">Define what happens when an event is received. Example: &ldquo;When a user stays on the Pricing page for > 30s, send them an AI-personalized discount.&rdquo;</p>
              <Link href="/dashboard/automations" className="text-emerald-400 hover:underline flex items-center gap-2 font-medium">
                Design your automation <Terminal className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Success Check */}
        <div className="mt-12 p-8 rounded-[2.5rem] bg-emerald-500/5 border border-emerald-500/20 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="text-emerald-500 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-emerald-400">Ready for Launch</h3>
          <p className="text-sm text-text-muted mt-2">Once embedded, MailMind AI will start receiving live signals from your website within seconds.</p>
        </div>
      </div>
    </div>
  );
}
