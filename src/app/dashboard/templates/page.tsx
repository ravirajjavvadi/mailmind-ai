'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Plus, Edit, Trash2, Sparkles, Eye, X } from 'lucide-react';
import { getUserTemplates, deleteTemplate } from './actions';
import Link from 'next/link';

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewTemplate, setPreviewTemplate] = useState<any | null>(null);

  useEffect(() => {
    async function fetchTemplates() {
      try {
        const data = await getUserTemplates();
        setTemplates(data);
      } catch (err) {
        console.error("Failed to load templates", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTemplates();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this template?")) {
      await deleteTemplate(id);
      setTemplates(templates.filter(t => t.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Template Library</h1>
          <p className="text-text-muted mt-1">Manage your custom email designs and AI-generated content</p>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard/ai-writer" className="btn-ultra bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-300 hover:text-white px-6 py-2.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> AI Generator
          </Link>
          <button className="btn-ultra btn-ultra-primary px-6 py-2.5 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Blank
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : templates.length === 0 ? (
        <div className="card-beast-v2 glass-ultra p-16 text-center border-dashed border-white/10 flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
            <FileText className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-xl font-bold mb-2">No Templates Found</h3>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            You haven't created any custom email templates yet. Use the AI Writer to instantly generate high-converting copy, or build one from scratch.
          </p>
          <Link href="/dashboard/ai-writer" className="btn-ultra btn-ultra-primary px-8 py-3">
            Open AI Writer
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {templates.map((template, i) => (
            <motion.div 
              key={template.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="card-beast-v2 glass-ultra p-6 border-white/10 hover:border-indigo-500/30 transition-all group flex flex-col h-[280px]"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20">
                  <FileText className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setPreviewTemplate(template)}
                    className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(template.id)}
                    className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-1 truncate">{template.name}</h3>
                <p className="text-xs font-medium text-slate-400 truncate">Subj: {template.subject}</p>
              </div>

              <div className="mt-4 flex-1 bg-slate-950/50 rounded-xl border border-white/5 p-4 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/90 z-10"></div>
                <p className="text-[10px] text-slate-500 font-mono whitespace-pre-wrap">
                  {template.htmlContent.substring(0, 150)}...
                </p>
              </div>

              <div className="mt-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                <span>Created {new Date(template.createdAt).toLocaleDateString()}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Live Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-950">
              <div>
                <h3 className="font-bold text-white">{previewTemplate.name}</h3>
                <p className="text-xs text-slate-400">Subject: {previewTemplate.subject}</p>
              </div>
              <button 
                onClick={() => setPreviewTemplate(null)}
                className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto bg-white/5 p-8 relative">
              <div className="bg-white rounded-lg shadow-xl overflow-hidden mx-auto max-w-[600px] min-h-[400px]">
                {/* We use an iframe-like rendering or just dangerouslySetInnerHTML. 
                    Since the templates might have dark backgrounds, we just inject it directly. */}
                <div dangerouslySetInnerHTML={{ __html: previewTemplate.htmlContent }} />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
