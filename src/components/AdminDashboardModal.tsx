import React, { useEffect, useState } from 'react';
import { X, Activity, Database, CheckCircle2, Search, Globe, ShieldCheck, RefreshCw } from 'lucide-react';
import { AdminStats, Language } from '../types';
import { getApiUrl } from '../utils/apiConfig';

interface AdminDashboardModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  language,
  onClose,
}) => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch(getApiUrl('/api/admin/stats'))
        .then(res => res.json())
        .then(data => {
          if (data.success && data.data) {
            setStats(data.data);
          }
        })
        .catch(err => console.error('Failed to fetch admin stats:', err))
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-xs">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">Scheme Discovery Platform Admin & System Status</h3>
              <p className="text-xs text-slate-400">Aggregated non-sensitive operational metrics & verification counts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {loading ? (
            <div className="py-16 text-center text-slate-500 flex items-center justify-center gap-2">
              <RefreshCw className="w-5 h-5 animate-spin text-orange-600" />
              <span>Fetching latest platform statistics...</span>
            </div>
          ) : stats ? (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="text-xs font-bold text-slate-500">Total Active Schemes</div>
                  <div className="text-2xl font-black text-slate-900">{stats.totalSchemes}</div>
                  <div className="text-[11px] text-emerald-700 font-medium">Synced with Govt Gazette</div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <div className="text-xs font-bold text-emerald-900">Official Verified</div>
                  <div className="text-2xl font-black text-emerald-950">{stats.verifiedSchemesCount}</div>
                  <div className="text-[11px] text-emerald-700 font-medium">100% Direct Portal Links</div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
                  <div className="text-xs font-bold text-amber-900">Avg Qualification Match</div>
                  <div className="text-2xl font-black text-amber-950">{stats.averageMatchScore}%</div>
                  <div className="text-[11px] text-amber-800 font-medium">Weighted Engine Rating</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1">
                  <div className="text-xs font-bold text-slate-400">System Status</div>
                  <div className="text-xl font-black text-emerald-400 flex items-center gap-1.5 pt-1">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{stats.systemHealth}</span>
                  </div>
                </div>
              </div>

              {/* Category Distribution */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-orange-600" />
                  <span>Category Distribution Across Central Database</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.entries(stats.categoryBreakdown).map(([cat, count]) => (
                    <div key={cat} className="p-2.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">{cat}</span>
                      <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-900 font-bold">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Search Intents */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-orange-600" />
                  <span>Top Citizen Natural Language Queries</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {stats.popularSearchTerms.map((term, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200">
                      "{term}"
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">Failed to load admin metrics.</div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
