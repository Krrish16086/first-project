import React from 'react';
import { Globe2, Heart, ArrowUp, ShieldCheck, Sparkles } from 'lucide-react';
import { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onOpenAiFinder: () => void;
  onOpenSubmitModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenAiFinder,
  onOpenSubmitModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0D10] text-zinc-400 border-t border-white/5 text-xs py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-extrabold text-base">
              <div className="w-8 h-8 rounded bg-cyan-500 flex items-center justify-center text-black font-black text-lg">
                C
              </div>
              <span className="font-extrabold text-lg tracking-tight">Context<span className="text-cyan-400">X</span></span>
              <span className="text-amber-400 font-bold text-xs">⭐⭐⭐⭐⭐</span>
            </div>
            <p className="text-zinc-400 leading-relaxed font-mono text-[11px]">
              “One Codebase. Every AI. The Right Context.”
            </p>
            <p className="text-zinc-500 text-xs leading-relaxed font-normal">
              The premier global discovery platform for developers, researchers, students, and founders.
            </p>
          </div>

          {/* Directory Links */}
          <div className="space-y-2">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">Categories</h4>
            <ul className="space-y-1.5 text-zinc-400 font-mono text-xs">
              <li>
                <button onClick={() => onSelectCategory('coding')} className="hover:text-cyan-400 transition-colors">
                  Coding & Dev Tools
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('ai')} className="hover:text-cyan-400 transition-colors">
                  AI & Machine Learning
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('education')} className="hover:text-cyan-400 transition-colors">
                  Education & Courseware
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('research')} className="hover:text-cyan-400 transition-colors">
                  Research & Papers
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('hackathons')} className="hover:text-cyan-400 transition-colors">
                  Hackathons & Competitions
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">Platform Tools</h4>
            <ul className="space-y-1.5 text-zinc-400 font-mono text-xs">
              <li>
                <button onClick={onOpenAiFinder} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" /> AI Website Matcher
                </button>
              </li>
              <li>
                <button onClick={onOpenSubmitModal} className="hover:text-cyan-400 transition-colors">
                  Nominate a Website
                </button>
              </li>
              <li>
                <span className="text-zinc-600">REST API Docs (v1.0)</span>
              </li>
            </ul>
          </div>

          {/* Verification Policy */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">Verification Engine</h4>
            <p className="text-zinc-400 leading-relaxed font-normal">
              Every website link is monitored for live uptime, SSL validity, and official brand domain authorization.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono text-[10px]">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% VERIFIED DOMAINS
            </div>
          </div>

        </div>

        {/* Bottom Status Bar - High Tech Bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase text-zinc-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-zinc-400">INDEX_STATUS:</span>
              <span className="text-emerald-400 font-bold">SYNCHRONIZED</span>
            </span>
            <span>|</span>
            <span className="flex items-center gap-1">
              <span className="text-zinc-400">LATENCY:</span>
              <span className="text-cyan-400 font-bold">24ms</span>
            </span>
            <span>|</span>
            <span className="flex items-center gap-1">
              <span className="text-zinc-400">ENGINE:</span>
              <span className="text-white font-bold">GEMINI 3.6 FLASH</span>
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-cyan-500/40 text-zinc-300 hover:text-white transition-all"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
