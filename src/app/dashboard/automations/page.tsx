'use client';

import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { 
  Zap, 
  Plus, 
  Play, 
  Save, 
  Trash2, 
  ChevronRight, 
  Bot, 
  Mail, 
  Code,
  Clock,
  CheckCircle2,
  AlertCircle,
  GripVertical,
  Settings
} from 'lucide-react';

type AutomationBlock = {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'ai';
  title: string;
  description: string;
  config: any;
};

const initialBlocks: AutomationBlock[] = [
  {
    id: '1',
    type: 'trigger',
    title: 'Website Registration',
    description: 'Triggered when a new user signs up via Webhook',
    config: { event: 'user.signup' }
  },
  {
    id: '2',
    type: 'ai',
    title: 'AI Personalization',
    description: 'Generate personalized welcome message from user data',
    config: { model: 'gemini-pro', prompt: 'Welcome {{name}}' }
  },
  {
    id: '3',
    type: 'action',
    title: 'Send Welcome Email',
    description: 'Dispatch the generated email via Gmail SMTP',
    config: { provider: 'gmail' }
  }
];

export default function AutomationsPage() {
  const [blocks, setBlocks] = useState<AutomationBlock[]>(initialBlocks);
  const [isSaving, setIsSaving] = useState(false);

  const addBlock = (type: AutomationBlock['type']) => {
    const newBlock: AutomationBlock = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title: type === 'ai' ? 'AI Text Generator' : type === 'condition' ? 'IF/THEN Logic' : 'New Action',
      description: 'Configure this step to build your workflow',
      config: {}
    };
    setBlocks([...blocks, newBlock]);
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading">Student Onboarding Flow</h1>
          <p className="text-text-muted mt-1">Configuring AI-driven welcome sequence</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn glass border-white/10 hover:bg-white/5">
            <Play className="w-4 h-4 text-emerald-400" />
            Test Run
          </button>
          <button 
            onClick={() => { setIsSaving(true); setTimeout(() => setIsSaving(false), 2000); }}
            className="btn btn-primary"
          >
            {isSaving ? <Clock className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {isSaving ? 'Saving...' : 'Save Workflow'}
          </button>
        </div>
      </div>

      {/* Builder Space */}
      <div className="relative pt-10 pb-20">
        {/* Connecting Lines */}
        <div className="absolute left-[39px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-white/5 to-transparent" />

        <Reorder.Group axis="y" values={blocks} onReorder={setBlocks} className="space-y-6">
          {blocks.map((block) => (
            <Reorder.Item 
              key={block.id} 
              value={block}
              className="relative pl-20 group"
            >
              {/* Connector Dot */}
              <div className="absolute left-[30px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#05070a] border-4 border-primary shadow-[0_0_15px_rgba(99,102,241,0.5)] z-10" />

              <div className="card bg-slate-900/40 border-white/10 hover:border-primary/50 transition-all p-6 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="cursor-grab active:cursor-grabbing text-white/20 group-hover:text-white/40 transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </div>
                  
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
                    block.type === 'trigger' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    block.type === 'ai' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                    block.type === 'condition' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                    'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {block.type === 'trigger' ? <Zap className="w-6 h-6" /> :
                     block.type === 'ai' ? <Bot className="w-6 h-6" /> :
                     block.type === 'condition' ? <Code className="w-6 h-6" /> :
                     <Mail className="w-6 h-6" />}
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">{block.title}</h3>
                    <p className="text-text-muted text-sm">{block.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button className="p-2 hover:bg-white/5 rounded-lg text-text-muted transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => removeBlock(block.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-text-muted hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>

        {/* Add Block Buttons */}
        <div className="pl-20 mt-10">
          <div className="flex items-center gap-4 p-4 border border-dashed border-white/10 rounded-2xl bg-white/[0.02]">
            <span className="text-xs font-bold text-text-muted uppercase tracking-widest px-4">Add Step:</span>
            <button onClick={() => addBlock('action')} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-xs font-semibold">
              <Plus className="w-3 h-3" /> Action
            </button>
            <button onClick={() => addBlock('ai')} className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-xl transition-all text-xs font-semibold text-indigo-300">
              <Bot className="w-3 h-3" /> AI Engine
            </button>
            <button onClick={() => addBlock('condition')} className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 rounded-xl transition-all text-xs font-semibold text-purple-300">
              <Code className="w-3 h-3" /> Logic
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Tool */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-8 bg-gradient-to-br from-indigo-500/5 to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <Bot className="w-6 h-6 text-indigo-400" />
            <h3 className="text-xl font-bold">AI Assistant</h3>
          </div>
          <p className="text-text-muted text-sm mb-6">
            Describe the workflow you want to build, and our AI will generate the blocks for you.
          </p>
          <div className="relative">
            <textarea 
              placeholder="e.g. When a student pays, send them a receipt and notify the team on WhatsApp..."
              className="w-full h-24 bg-slate-950 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all resize-none"
            />
            <button className="absolute right-3 bottom-3 btn btn-primary py-2 px-4 text-xs">
              Generate Workflow
            </button>
          </div>
        </div>

        <div className="card p-8">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl font-bold">Quick Recipes</h3>
          </div>
          <div className="space-y-3">
            {[
              "Student Registration & Welcome",
              "Payment Success & Digital Invoice",
              "Course Completion Certificate",
              "Event Reminder & Schedule"
            ].map((recipe, i) => (
              <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all group text-left border border-transparent hover:border-white/5">
                <span className="text-sm font-medium text-text-muted group-hover:text-white">{recipe}</span>
                <Plus className="w-4 h-4 text-white/20 group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
