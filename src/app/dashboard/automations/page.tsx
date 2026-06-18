'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Plus, Bot, Link as LinkIcon, Edit, Trash2, ArrowRight } from 'lucide-react';
import { getAllWorkflows, createWorkflow, deleteWorkflow } from './actions';
import { getUserApps } from '../actions';
import { getUserTemplates } from '../templates/actions';

export default function AutomationsPage() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [apps, setApps] = useState<any[]>([]);
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    appId: '',
    triggerEvent: '',
    templateId: '',
    condition: ''
  });

  useEffect(() => {
    async function loadData() {
      try {
        const [w, a, t] = await Promise.all([
          getAllWorkflows(),
          getUserApps(),
          getUserTemplates()
        ]);
        setWorkflows(w);
        setApps(a);
        setTemplates(t);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.appId || !formData.triggerEvent || !formData.templateId) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const newWf = await createWorkflow(formData);
      // reload to get relations
      const updated = await getAllWorkflows();
      setWorkflows(updated);
      setIsCreating(false);
      setFormData({ name: '', appId: '', triggerEvent: '', templateId: '', condition: '' });
    } catch (err) {
      console.error(err);
      alert("Failed to create automation.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this automation rule?")) {
      try {
        await deleteWorkflow(id);
        setWorkflows(workflows.filter(w => w.id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete automation. It may be locked.");
      }
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Automations Engine</h1>
          <p className="text-slate-400">Wire up triggers from your connected projects to your AI email templates.</p>
        </div>
        {!isCreating && (
          <button 
            onClick={() => setIsCreating(true)}
            className="btn-ultra btn-ultra-primary px-6 py-3 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> New Rule
          </button>
        )}
      </div>

      {isCreating && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-beast-v2 glass p-8 border-indigo-500/30"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2"><Zap className="text-indigo-400" /> Create Automation Rule</h2>
            <button onClick={() => setIsCreating(false)} className="text-slate-500 hover:text-white">Cancel</button>
          </div>

          <form onSubmit={handleCreate} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rule Name</label>
                <input 
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Send Welcome Offer"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Project</label>
                <select 
                  value={formData.appId}
                  onChange={e => setFormData({...formData, appId: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="">-- Choose Project --</option>
                  {apps.map(app => <option key={app.id} value={app.id}>{app.name} ({app.domain})</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Trigger Signal (Event Name)</label>
                <input 
                  type="text"
                  value={formData.triggerEvent}
                  onChange={e => setFormData({...formData, triggerEvent: e.target.value})}
                  placeholder="e.g., test_passed, user_signup"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Email Template</label>
                <select 
                  value={formData.templateId}
                  onChange={e => setFormData({...formData, templateId: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="">-- Choose Template --</option>
                  {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Condition (Optional)</label>
                <input 
                  type="text"
                  value={formData.condition}
                  onChange={e => setFormData({...formData, condition: e.target.value})}
                  placeholder="e.g., data.score > 80 (Leave blank to trigger always)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
            <button type="submit" className="btn-ultra btn-ultra-primary w-full py-4">Save Automation Rule</button>
          </form>
        </motion.div>
      )}

      {loading ? (
        <div className="text-center py-20"><div className="animate-spin w-8 h-8 border-2 border-indigo-500 rounded-full mx-auto border-t-transparent"></div></div>
      ) : workflows.length === 0 && !isCreating ? (
        <div className="card-beast-v2 glass p-16 text-center border-dashed border-white/10">
          <Bot className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">No active rules</h3>
          <p className="text-slate-400 mb-6">You haven't wired any triggers to templates yet.</p>
          <button onClick={() => setIsCreating(true)} className="btn-ultra btn-ultra-primary px-6 py-2 text-sm">Create First Rule</button>
        </div>
      ) : (
        <div className="space-y-4">
          {workflows.map(wf => (
            <div key={wf.id} className="card-beast-v2 glass p-6 border-white/5 hover:border-indigo-500/30 transition-all flex items-center justify-between group">
              <div className="flex items-center gap-8">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20">
                  <LinkIcon className="text-indigo-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{wf.name}</h3>
                  <div className="flex items-center gap-3 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <span className="text-emerald-400">{wf.app?.name || 'Unknown Project'}</span>
                    <ArrowRight className="w-3 h-3 text-slate-600" />
                    <span>Signal: {wf.triggerEvent}</span>
                    <ArrowRight className="w-3 h-3 text-slate-600" />
                    <span className="text-purple-400">Template: {wf.template?.name || 'Unknown'}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(wf.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
