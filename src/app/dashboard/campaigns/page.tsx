'use client';

import React from 'react';
import { 
  Send, 
  Mail, 
  Calendar, 
  Users, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  Plus,
  ArrowRight
} from 'lucide-react';

const campaigns = [
  { id: 1, name: "Summer Internship Offer", status: "Sent", recipients: 450, openRate: "82%", date: "Jun 05, 2026" },
  { id: 2, name: "Member Subscription Renewal", status: "Scheduled", recipients: 1200, openRate: "-", date: "Jun 10, 2026" },
  { id: 3, name: "Platform Update Notice", status: "Draft", recipients: 0, openRate: "-", date: "Not set" },
  { id: 4, name: "New User Onboarding", status: "Active", recipients: "Flow", openRate: "94%", date: "Ongoing" },
];

export default function CampaignsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading">Campaigns</h1>
          <p className="text-text-muted mt-1">Manage and track your email outreach programs</p>
        </div>
        <button className="btn btn-primary">
          <Plus className="w-4 h-4" />
          Create Campaign
        </button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Active Campaigns", value: "4", icon: <Send className="w-5 h-5 text-indigo-400" /> },
          { label: "Total Delivered", value: "28,450", icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" /> },
          { label: "Avg. Open Rate", value: "62.4%", icon: <Users className="w-5 h-5 text-blue-400" /> },
        ].map((stat, i) => (
          <div key={i} className="card flex items-center gap-6">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-text-muted uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold font-heading">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Campaigns Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/5">
                <th className="px-8 py-5 text-xs font-bold text-text-muted uppercase">Campaign Name</th>
                <th className="px-8 py-5 text-xs font-bold text-text-muted uppercase">Status</th>
                <th className="px-8 py-5 text-xs font-bold text-text-muted uppercase">Recipients</th>
                <th className="px-8 py-5 text-xs font-bold text-text-muted uppercase">Open Rate</th>
                <th className="px-8 py-5 text-xs font-bold text-text-muted uppercase">Send Date</th>
                <th className="px-8 py-5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-bold">{campaign.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        campaign.status === 'Sent' ? 'bg-emerald-400' :
                        campaign.status === 'Scheduled' ? 'bg-blue-400' :
                        campaign.status === 'Active' ? 'bg-indigo-400 animate-pulse' : 'bg-slate-500'
                      }`} />
                      <span className="text-sm">{campaign.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm text-text-muted">{campaign.recipients}</td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-bold text-white">{campaign.openRate}</span>
                  </td>
                  <td className="px-8 py-6 text-sm text-text-muted">{campaign.date}</td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-text-muted hover:text-white transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 border-t border-white/5 bg-white/[0.01]">
          <button className="w-full flex items-center justify-center gap-2 text-xs font-bold text-text-muted hover:text-white transition-all">
            View All Historical Data
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
