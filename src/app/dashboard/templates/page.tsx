'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layout, 
  Type, 
  Image as ImageIcon, 
  Square, 
  MousePointer2, 
  Save, 
  Eye, 
  Layers,
  ChevronRight,
  Plus,
  Trash2,
  Settings,
  GripVertical
} from 'lucide-react';

const componentCategories = [
  { id: 'basics', label: 'Basics', icon: <Square className="w-4 h-4" /> },
  { id: 'content', label: 'Content', icon: <Type className="w-4 h-4" /> },
  { id: 'layout', label: 'Layout', icon: <Layout className="w-4 h-4" /> },
];

const availableComponents = [
  { id: 'logo', label: 'Logo Header', icon: <ImageIcon className="w-4 h-4" /> },
  { id: 'hero', label: 'Hero Section', icon: <Layout className="w-4 h-4" /> },
  { id: 'text', label: 'Text Block', icon: <Type className="w-4 h-4" /> },
  { id: 'button', label: 'CTA Button', icon: <Square className="w-4 h-4" /> },
  { id: 'footer', label: 'Modern Footer', icon: <Layers className="w-4 h-4" /> },
];

export default function TemplateBuilderPage() {
  const [activeTab, setActiveTab] = useState('basics');
  const [templateBlocks, setTemplateBlocks] = useState([
    { id: '1', type: 'logo' },
    { id: '2', type: 'hero' },
    { id: '3', type: 'text' },
  ]);

  return (
    <div className="h-[calc(100vh-140px)] flex gap-8">
      {/* Components Sidebar */}
      <div className="w-72 flex flex-col gap-6">
        <div className="card p-0 overflow-hidden flex flex-col h-full">
          <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center gap-2">
            {componentCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex-1 flex flex-col items-center gap-2 py-3 rounded-xl transition-all ${
                  activeTab === cat.id 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {cat.icon}
                <span className="text-[10px] font-bold uppercase tracking-wider">{cat.label}</span>
              </button>
            ))}
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest px-2 mb-4">Drag to add</p>
            {availableComponents.map((comp) => (
              <div 
                key={comp.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] cursor-grab hover:border-primary/30 hover:bg-primary/5 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  {comp.icon}
                </div>
                <span className="text-sm font-medium text-text-muted group-hover:text-white">{comp.label}</span>
                <Plus className="w-4 h-4 ml-auto text-white/10 group-hover:text-primary transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editor Canvas */}
      <div className="flex-1 card p-0 bg-slate-950/50 border-white/5 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#05070a]">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold px-4 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">Desktop View</span>
            <span className="text-sm font-medium text-text-muted hover:text-white cursor-pointer px-4">Mobile View</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 hover:bg-white/5 rounded-xl text-text-muted transition-colors">
              <Eye className="w-5 h-5" />
            </button>
            <button className="btn btn-primary py-2 px-6">
              <Save className="w-4 h-4" />
              Save Template
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-12 bg-pattern">
          <div className="max-w-[600px] mx-auto bg-slate-900 shadow-2xl rounded-2xl min-h-full border border-white/5 overflow-hidden">
            {templateBlocks.map((block, index) => (
              <div key={block.id} className="relative group border-b border-transparent hover:border-primary/30 transition-all">
                {/* Floating Toolbar */}
                <div className="absolute right-4 top-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 z-20">
                  <button className="p-2 bg-slate-950 border border-white/10 rounded-lg text-text-muted hover:text-white transition-colors">
                    <Settings className="w-3 h-3" />
                  </button>
                  <button className="p-2 bg-slate-950 border border-white/10 rounded-lg text-text-muted hover:text-red-400 transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 cursor-grab">
                  <GripVertical className="w-4 h-4 text-text-muted" />
                </div>

                {/* Block Content */}
                <div className="p-12">
                  {block.type === 'logo' && (
                    <div className="flex justify-center mb-8">
                      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">JR</span>
                      </div>
                    </div>
                  )}
                  {block.type === 'hero' && (
                    <div className="space-y-6 text-center">
                      <h1 className="text-3xl font-extrabold text-white">Congratulations, Ravi!</h1>
                      <div className="w-full h-48 bg-white/5 rounded-2xl border border-dashed border-white/10 flex items-center justify-center text-text-muted italic">
                        [ Hero Image Placeholder ]
                      </div>
                    </div>
                  )}
                  {block.type === 'text' && (
                    <div className="space-y-4">
                      <p className="text-slate-400 leading-relaxed">
                        We are thrilled to inform you that your application for the 
                        <span className="text-primary font-bold"> AI Masterclass 2026 </span> 
                        has been successfully approved. Get ready to dive deep into the world of agentic workflows and neural architectures.
                      </p>
                      <button className="w-full mt-6 py-4 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20">
                        View Enrollment Details
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div className="p-8 border-t border-white/5 text-center text-[10px] text-text-muted">
              &copy; 2026 JR Mail Automation Platform. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
