'use client';

import React from 'react';
import { Search, Bell, Plus } from 'lucide-react';

export default function Header({ user }: { user: any }) {
  return (
    <header className="flex items-center justify-between mb-10">
      <div>
        <h1 className="text-2xl font-bold font-heading">Good morning, {user?.name?.split(' ')[0] || 'Ravi'}!</h1>
        <p className="text-text-muted text-sm mt-1">Here&apos;s what&apos;s happening with your mail today.</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all w-64"
          />
        </div>

        <button className="p-2 hover:bg-white/5 rounded-xl text-text-muted hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#05070a]"></span>
        </button>

        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium transition-all group">
          <Plus className="w-4 h-4 text-primary group-hover:rotate-90 transition-transform" />
          <span>New Automation</span>
        </button>
      </div>
    </header>
  );
}
