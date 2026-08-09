import React from 'react';
import { Sparkles, ShieldCheck, ArrowRight, Zap, Code2, GraduationCap, Trophy, Rocket, Search } from 'lucide-react';
import { CategoryId } from '../types';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onOpenAiFinder: () => void;
  onSelectCategory: (categoryId: CategoryId) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  totalSites: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAiFinder,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
  totalSites,
}) => {
  const quickTags: { label: string; cat: CategoryId; icon: React.ReactNode }[] = [
    { label: 'Coding & DSA', cat: 'coding', icon: <Code2 className="w-3 h-3 text-cyan-400" /> },
    { label: 'Open Source AI', cat: 'ai', icon: <Sparkles className="w-3 h-3 text-cyan-300" /> },
    { label: 'MIT & CS Courses', cat: 'education', icon: <GraduationCap className="w-3 h-3 text-emerald-400" /> },
    { label: 'Hackathons', cat: 'hackathons', icon: <Trophy className="w-3 h-3 text-amber-400" /> },
    { label: 'Y Combinator & Startups', cat: 'startups', icon: <Rocket className="w-3 h-3 text-orange-400" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  };

  return (
    <div className="relative overflow-hidden bg-[#0A0A0B] text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-white/5 min-h-[85vh] flex items-center justify-center">
      
      {/* Video Background */}
      <video 
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover opacity-30 z-0 pointer-events-none mix-blend-screen"
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="background-animation.webm" type="video/webm" />
        <source src="background-animation.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-[#090A0F]/70 z-0 pointer-events-none" />

      {/* Background Subtle Mesh Glow (Fallback) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto text-center space-y-8"
      >
        
        {/* Top Status Pill */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-mono tracking-wide text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-[10px]">CONTEXT ENGINE:</span>
          <span>5,000+ CURATED AI PLATFORMS & REPOS</span>
          <span className="text-amber-400 font-bold ml-1">⭐⭐⭐⭐⭐</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-balance leading-tight">
          Context<span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.25)]">X</span>
        </motion.h1>

        {/* Subtitle / Tagline */}
        <motion.div variants={itemVariants} className="space-y-2">
          <p className="text-lg sm:text-2xl font-bold tracking-tight text-white/90">
            “One Codebase. Every AI. The Right Context.”
          </p>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto text-balance font-normal leading-relaxed">
            The high-performance platform directory and AI matcher connecting developers, CS students, and AI researchers with verified tools, courseware, and repositories.
          </p>
        </motion.div>

        {/* Search & AI Bar Combo */}
        <motion.div variants={itemVariants} className="max-w-2xl mx-auto space-y-4">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative flex items-center p-1.5 rounded-2xl bg-[#0F0F12]/80 backdrop-blur-xl border border-white/10 shadow-2xl focus-within:border-cyan-500/60 transition-all"
          >
            <Search className="w-5 h-5 ml-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search GitHub, LeetCode, arXiv, Hugging Face, Coursera..."
              className="w-full bg-transparent px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none font-mono"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenAiFinder}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 shrink-0"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>AI Matcher</span>
            </motion.button>
          </motion.div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
            <span className="text-zinc-500 text-[10px] uppercase font-mono tracking-widest font-bold mr-1">Trending:</span>
            {quickTags.map((tag, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectCategory(tag.cat)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-300 transition-colors text-[11px]"
              >
                {tag.icon}
                <span>{tag.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Platform Metric Badges */}
        <motion.div variants={itemVariants} className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-white/5">
          <motion.div whileHover={{ y: -5 }} className="p-3 rounded-xl bg-[#16161A]/80 backdrop-blur-md border border-white/5 text-center transition-all hover:border-white/10 hover:shadow-xl hover:shadow-black/50">
            <div className="text-xl sm:text-2xl font-bold font-mono text-white">{totalSites}+</div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mt-0.5">Verified Platforms</div>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="p-3 rounded-xl bg-[#16161A]/80 backdrop-blur-md border border-white/5 text-center transition-all hover:border-white/10 hover:shadow-xl hover:shadow-black/50">
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">100%</div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mt-0.5">Official Direct URLs</div>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="p-3 rounded-xl bg-[#16161A]/80 backdrop-blur-md border border-white/5 text-center transition-all hover:border-white/10 hover:shadow-xl hover:shadow-black/50">
            <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-400">Gemini 3.6</div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mt-0.5">AI Engine Matcher</div>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="p-3 rounded-xl bg-[#16161A]/80 backdrop-blur-md border border-white/5 text-center transition-all hover:border-white/10 hover:shadow-xl hover:shadow-black/50">
            <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-400">FREE</div>
            <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider mt-0.5">Student Developer Perks</div>
          </motion.div>
        </motion.div>

      </motion.div>
    </div>
  );
};
