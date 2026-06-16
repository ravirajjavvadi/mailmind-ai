'use client';

import React, { useEffect, useState } from 'react';
import { Users, Filter, Download, UserPlus, Mail } from 'lucide-react';
import { getAudience } from './actions';

export default function AudiencePage() {
  const [audience, setAudience] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAudience();
        setAudience(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Audience CRM</h1>
          <p className="text-slate-400 mt-1">Automatically collected leads from your triggers.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn-ultra bg-white/5 border-white/10 hover:bg-white/10 text-white px-4 py-2 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="btn-ultra bg-white/5 border-white/10 hover:bg-white/10 text-white px-4 py-2 flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button className="btn-ultra btn-ultra-primary px-6 py-2 flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Add Contact
          </button>
        </div>
      </div>

      <div className="card-beast-v2 glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/50 border-b border-white/10 text-xs uppercase tracking-wider text-slate-500 font-bold">
              <tr>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Source Metadata</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    <div className="animate-spin w-6 h-6 border-2 border-indigo-500 rounded-full mx-auto border-t-transparent mb-4"></div>
                    Loading CRM...
                  </td>
                </tr>
              ) : audience.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    <Users className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                    No contacts found. Contacts are automatically added when they trigger an automation.
                  </td>
                </tr>
              ) : (
                audience.map(user => (
                  <tr key={user.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                          {(user.firstName?.[0] || user.email[0]).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-white">{user.firstName} {user.lastName}</p>
                          <p className="text-xs text-slate-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                        {JSON.stringify(user.metadata || {})}
                      </code>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-xs">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-indigo-400 hover:text-white transition-colors">
                        <Mail className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
