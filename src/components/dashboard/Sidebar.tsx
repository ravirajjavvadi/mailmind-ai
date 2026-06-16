'use client';

import React from 'react';
import { 
  Layout, 
  Settings, 
  Mail, 
  Users, 
  Zap, 
  BarChart3, 
  LogOut,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

const sidebarItems = [
  { icon: <Layout className="w-5 h-5" />, label: "Overview", href: "/dashboard" },
  { icon: <Sparkles className="w-5 h-5" />, label: "AI Writer", href: "/dashboard/ai-writer" },
  { icon: <Layout className="w-5 h-5" />, label: "Templates", href: "/dashboard/templates" },
  { icon: <Zap className="w-5 h-5" />, label: "Automations", href: "/dashboard/automations" },
  { icon: <Mail className="w-5 h-5" />, label: "Campaigns", href: "/dashboard/campaigns" },
  { icon: <Users className="w-5 h-5" />, label: "Audience", href: "/dashboard/audience" },
  { icon: <BarChart3 className="w-5 h-5" />, label: "Analytics", href: "/dashboard/analytics" },
  { icon: <Settings className="w-5 h-5" />, label: "Settings", href: "/dashboard/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-white/5 flex flex-col glass my-4 ml-4 rounded-3xl overflow-hidden sticky top-4 h-[calc(100vh-32px)] flex-shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
          <Mail className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold font-heading gradient-text">JR Mail</span>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-2">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.label} 
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span className="font-medium text-sm">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button 
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-text-muted hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}
