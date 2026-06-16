'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Copy, Loader2, Wand2, Save } from 'lucide-react';
import { generateAIContent } from '../actions';
import { createTemplate } from '../templates/actions';
import { useRouter } from 'next/navigation';

export default function AIWriterPage() {
  const [prompt, setPrompt] = useState('');
  const [context, setContext] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const content = await generateAIContent(prompt, context);
      setResult(content || '');
    } catch (err) {
      console.error(err);
      alert("AI took a coffee break. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTemplate = async () => {
    if (!result) return;
    const name = window.prompt("Enter a name for this Template (e.g. 'Offer Letter'):");
    if (!name) return;
    const subject = window.prompt("Enter a default Subject Line:");
    if (!subject) return;

    setSaving(true);
    try {
      await createTemplate(name, subject, result);
      alert("Template saved successfully!");
      router.push('/dashboard/templates');
    } catch (err) {
      console.error(err);
      alert("Failed to save template.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2 flex items-center gap-3">
            AI Writer <Sparkles className="text-primary w-6 h-6 animate-pulse" />
          </h1>
          <p className="text-text-muted">Generate high-conversion, brand-aware email copy in seconds.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-sm transition-all flex items-center gap-2">
            <Copy className="w-4 h-4 text-slate-400" />
            <span>Copy Recent</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Input */}
        <div className="space-y-6">
          <div className="card-beast-v2 p-8 glass border-white/10 bg-white/[0.02]">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest text-[10px]">What are you writing?</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A selection email for candidates who scored above 80 on the internship test."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 h-32 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest text-[10px]">Context / Tone (Optional)</label>
                <input 
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g., Professional yet encouraging, mention our 3-month stipend program."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="btn-ultra btn-ultra-primary w-full py-4 flex items-center justify-center gap-3 group"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Forge AI Content
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Result */}
        <div className="h-full min-h-[500px]">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-beast-v2 p-8 glass-ultra border-primary/20 bg-primary/[0.01] h-full flex flex-col"
            >
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/5">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Protocol Output</span>
                <div className="flex gap-2">
                  <button 
                    onClick={handleSaveTemplate}
                    disabled={saving}
                    className="px-3 py-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-bold"
                  >
                    {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                    Save as Template
                  </button>
                  <button 
                    onClick={() => navigator.clipboard.writeText(result)}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 whitespace-pre-wrap text-slate-300 text-sm leading-relaxed font-sans italic">
                {result}
              </div>
            </motion.div>
          ) : (
            <div className="h-full border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center opacity-40">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="text-slate-500 w-8 h-8" />
              </div>
              <p className="text-sm font-medium text-slate-400">Your AI-forged content will appear here.</p>
              <p className="text-xs text-slate-600 mt-2">Enter a prompt to initialize the writer.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
