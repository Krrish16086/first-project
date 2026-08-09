import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  Heart,
  PlusCircle,
  Sun,
  Moon,
  GraduationCap,
  ShieldCheck,
  ChevronDown,
  Settings,
  Database,
} from 'lucide-react';
import { UserRole, User } from '../types';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  currentUser: User;
  setCurrentUserRole: (role: UserRole) => void;
  favoritesCount: number;
  onOpenAiFinder: () => void;
  onOpenSubmitModal: () => void;
  onOpenAdminDashboard: () => void;
  onOpenRepoContext: () => void;
  onSelectStudentTab: () => void;
  onOpenFavoritesTab: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  currentUser,
  setCurrentUserRole,
  favoritesCount,
  onOpenAiFinder,
  onOpenSubmitModal,
  onOpenAdminDashboard,
  onOpenRepoContext,
  onSelectStudentTab,
  onOpenFavoritesTab,
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const roles: { id: UserRole; label: string; icon: string }[] = [
    { id: 'student', label: 'Student', icon: '🎓' },
    { id: 'developer', label: 'Developer', icon: '💻' },
    { id: 'researcher', label: 'Researcher', icon: '🔬' },
    { id: 'founder', label: 'Founder', icon: '🚀' },
    { id: 'admin', label: 'Admin', icon: '⚙️' },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/90 dark:bg-[#0F0F12]/90 border-b border-zinc-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer select-none group"
          onClick={() => setActiveTab('explore')}
        >
          <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center text-black font-black text-lg shadow-sm shadow-cyan-500/30 group-hover:bg-cyan-400 transition-colors">
            C
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                Context<span className="text-cyan-500 dark:text-cyan-400">X</span>
              </span>
              <span className="text-[10px] text-amber-400 font-bold tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                ★ 5.0
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 tracking-tight hidden sm:block">
              One Codebase. Every AI. The Right Context.
            </p>
          </div>
        </div>

        {/* Global Search Bar (Middle) */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 5,000+ top platforms by stack, category..."
            className="w-full pl-10 pr-10 py-2 text-xs rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-cyan-500/50 transition-all"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-500 px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0B]">
            /
          </span>
        </div>

        {/* Action Buttons Right */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Repository Context Engine Button */}
          <button
            onClick={onOpenRepoContext}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 dark:text-zinc-300 border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 transition-all"
          >
            <Database className="w-4 h-4 text-emerald-500" />
            <span className="hidden md:inline">Context Engine</span>
          </button>
          
          {/* AI Finder Button */}
          <button
            onClick={onOpenAiFinder}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-black shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI Matcher</span>
            <span className="sm:hidden">AI</span>
          </button>

          {/* Student Perks Button */}
          <button
            onClick={onSelectStudentTab}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'student'
                ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-cyan-500" />
            <span className="hidden md:inline">For Students</span>
          </button>

          {/* Favorites Button */}
          <button
            onClick={onOpenFavoritesTab}
            className={`relative flex items-center justify-center p-2 rounded-lg transition-all ${
              activeTab === 'favorites'
                ? 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Your Favorites"
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-bold text-white bg-rose-500 rounded-full animate-pulse">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Submit Website Button */}
          <button
            onClick={onOpenSubmitModal}
            className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 hover:border-cyan-500/40 transition-all"
          >
            <PlusCircle className="w-4 h-4 text-cyan-500" />
            <span>+ SUBMIT SITE</span>
          </button>

          {/* Admin Dashboard Trigger (If Admin) */}
          {currentUser.role === 'admin' && (
            <button
              onClick={onOpenAdminDashboard}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 transition-all hover:bg-amber-500/20"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="p-2 rounded-lg text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* User Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-[10px] font-bold">
                {currentUser.name.charAt(0)}
              </span>
              <span className="hidden sm:inline capitalize">{currentUser.role}</span>
              <ChevronDown className="w-3 h-3 text-zinc-500" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-[#0F0F12] border border-slate-200 dark:border-white/10 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-1.5 border-b border-slate-100 dark:border-white/5 text-[10px] text-zinc-500 uppercase font-mono font-bold tracking-wider">
                  Select Persona
                </div>
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setCurrentUserRole(r.id);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-white/5 transition-colors ${
                      currentUser.role === r.id ? 'font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10' : 'text-slate-700 dark:text-zinc-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{r.icon}</span>
                      <span>{r.label}</span>
                    </span>
                    {currentUser.role === r.id && <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

