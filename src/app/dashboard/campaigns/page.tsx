'use client';

import React, { useState, useEffect } from 'react';
import { Send, Users, FileText, Loader2, Rocket } from 'lucide-react';
import { getUserTemplates } from '../templates/actions';

export default function CampaignsPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');

  useEffect(() => {
    getUserTemplates().then(t => {
      setTemplates(t);
      setLoading(false);
    });
  }, []);

  const handleLaunch = () => {
    if (!selectedTemplate) return alert("Select a template first.");
    setSending(true);
    setTimeout(() => {
      setSending(false);
      alert("Campaign launched successfully to all Audience members! (Simulated)");
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
          <Rocket className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold font-heading mb-4">Launch Campaign</h1>
        <p className="text-slate-400 max-w-xl mx-auto">Broadcast manual campaigns to your collected audience using your saved AI templates.</p>
      </div>

      <div className="card-beast-v2 glass p-8 border-white/10 space-y-8">
        <div className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" /> 1. Select Audience
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-indigo-500/10 border border-indigo-500/30 p-4 rounded-xl cursor-pointer">
              <h4 className="font-bold text-white">All Contacts</h4>
              <p className="text-xs text-slate-400">Send to everyone in your CRM</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl opacity-50 cursor-not-allowed">
              <h4 className="font-bold text-white">Custom Segment</h4>
              <p className="text-xs text-slate-400">Coming soon</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" /> 2. Select Template
          </h3>
          {loading ? (
             <div className="animate-spin w-5 h-5 border-2 border-indigo-500 rounded-full border-t-transparent"></div>
          ) : (
            <select 
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="">-- Choose Template --</option>
              {templates.map(t => <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>)}
            </select>
          )}
        </div>

        <div className="pt-6 border-t border-white/5">
          <button 
            onClick={handleLaunch}
            disabled={sending || !selectedTemplate}
            className="btn-ultra btn-ultra-primary w-full py-4 flex items-center justify-center gap-3 text-lg"
          >
            {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            {sending ? 'Launching Protocol...' : 'Initialize Launch'}
          </button>
        </div>
      </div>
    </div>
  );
}
