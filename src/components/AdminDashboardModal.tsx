import React, { useState } from 'react';
import {
  Settings,
  X,
  Check,
  Trash2,
  ShieldCheck,
  Star,
  Plus,
  BarChart3,
  Globe,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { Website } from '../types';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  websites: Website[];
  onApproveWebsite: (websiteId: string) => void;
  onRejectWebsite: (websiteId: string) => void;
  onToggleWebsiteFlag: (websiteId: string, flag: 'featured' | 'studentRecommended' | 'verified') => void;
  onDeleteWebsite: (websiteId: string) => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  websites,
  onApproveWebsite,
  onRejectWebsite,
  onToggleWebsiteFlag,
  onDeleteWebsite,
}) => {
  if (!isOpen) return null;
  const [activeTab, setActiveTab] = useState<'submissions' | 'directory' | 'analytics'>('submissions');

  const pendingWebsites = websites.filter((w) => w.status === 'pending');
  const approvedWebsites = websites.filter((w) => w.status === 'approved');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl my-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-900 via-stone-900 to-slate-950 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Settings className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Admin & Curation Dashboard</h2>
              <p className="text-xs text-amber-200/80">
                Manage live websites, approve nominations, and control feature highlights
              </p>
            </div>
          </div>

          {/* Admin Nav Tabs */}
          <div className="flex gap-2 mt-6 pt-2 border-t border-white/10 text-xs">
            <button
              onClick={() => setActiveTab('submissions')}
              className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'submissions'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <span>Pending Submissions</span>
              {pendingWebsites.length > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] bg-amber-950 text-amber-300 font-extrabold rounded-full">
                  {pendingWebsites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('directory')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                activeTab === 'directory'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              Directory Management ({approvedWebsites.length})
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                activeTab === 'analytics'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              Directory Analytics
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* Submissions Tab */}
          {activeTab === 'submissions' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                User Submitted Nominations ({pendingWebsites.length})
              </h3>

              {pendingWebsites.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                  <p className="text-sm font-bold text-slate-900 dark:text-white">All Submissions Reviewed!</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No pending nominations right now. You can test submitting one via the "Submit Site" button!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingWebsites.map((site) => (
                    <div
                      key={site.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{site.name}</h4>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-500">
                            {site.category}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                            {site.pricing}
                          </span>
                        </div>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-500 hover:underline"
                        >
                          {site.url}
                        </a>
                        <p className="text-xs text-slate-600 dark:text-slate-300">{site.description}</p>
                        {site.submitter && (
                          <div className="text-[10px] text-slate-400">Nominated by: {site.submitter}</div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <button
                          onClick={() => onApproveWebsite(site.id)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>

                        <button
                          onClick={() => onRejectWebsite(site.id)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-sm transition-all"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Directory Management Tab */}
          {activeTab === 'directory' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Live Directory Websites ({approvedWebsites.length})
              </h3>

              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {approvedWebsites.map((site) => (
                  <div key={site.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white truncate">{site.name}</span>
                        <span className="text-[10px] text-slate-400">({site.category})</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{site.url}</div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onToggleWebsiteFlag(site.id, 'featured')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                          site.featured
                            ? 'bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/40'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        Featured
                      </button>

                      <button
                        onClick={() => onToggleWebsiteFlag(site.id, 'studentRecommended')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                          site.studentRecommended
                            ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        Student
                      </button>

                      <button
                        onClick={() => onDeleteWebsite(site.id)}
                        className="p-1.5 rounded-full hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"
                        title="Delete website"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{approvedWebsites.length}</div>
                  <div className="text-xs text-slate-500">Live Directories</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {approvedWebsites.filter((w) => w.studentRecommended).length}
                  </div>
                  <div className="text-xs text-slate-500">Student Recommended</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">
                    {approvedWebsites.filter((w) => w.pricing === 'Free').length}
                  </div>
                  <div className="text-xs text-slate-500">100% Free Tools</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-amber-500">4.85</div>
                  <div className="text-xs text-slate-500">Average Platform Score</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="text-xs font-bold uppercase text-slate-400">
                  Top User Search Traffic Categories
                </h4>
                <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>1. Coding & Dev Tools</span>
                    <span className="font-mono font-bold text-blue-500">38% traffic</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2. AI & Machine Learning</span>
                    <span className="font-mono font-bold text-purple-500">29% traffic</span>
                  </div>
                  <div className="flex justify-between">
                    <span>3. Education & Student Perks</span>
                    <span className="font-mono font-bold text-emerald-500">18% traffic</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4. Research & Academic Papers</span>
                    <span className="font-mono font-bold text-amber-500">15% traffic</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
