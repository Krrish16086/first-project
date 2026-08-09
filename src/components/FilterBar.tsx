import React from 'react';
import {
  Code2,
  Sparkles,
  GraduationCap,
  BookOpenCheck,
  Briefcase,
  Trophy,
  Rocket,
  Palette,
  Zap,
  Globe,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Check,
} from 'lucide-react';
import { CategoryId, PricingType } from '../types';
import { CATEGORIES } from '../data/categories';

interface FilterBarProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  selectedPricing: PricingType | 'all';
  onSelectPricing: (pricing: PricingType | 'all') => void;
  studentOnly: boolean;
  onToggleStudentOnly: () => void;
  sortBy: 'featured' | 'rating' | 'reviews' | 'alphabetical';
  onSelectSortBy: (sort: 'featured' | 'rating' | 'reviews' | 'alphabetical') => void;
  denseView: boolean;
  setDenseView: (dense: boolean) => void;
  totalResultsCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedPricing,
  onSelectPricing,
  studentOnly,
  onToggleStudentOnly,
  sortBy,
  onSelectSortBy,
  denseView,
  setDenseView,
  totalResultsCount,
}) => {
  const categoryIcons: Record<string, React.ReactNode> = {
    coding: <Code2 className="w-3.5 h-3.5" />,
    ai: <Sparkles className="w-3.5 h-3.5" />,
    education: <GraduationCap className="w-3.5 h-3.5" />,
    research: <BookOpenCheck className="w-3.5 h-3.5" />,
    career: <Briefcase className="w-3.5 h-3.5" />,
    hackathons: <Trophy className="w-3.5 h-3.5" />,
    startups: <Rocket className="w-3.5 h-3.5" />,
    design: <Palette className="w-3.5 h-3.5" />,
    productivity: <Zap className="w-3.5 h-3.5" />,
    science: <Globe className="w-3.5 h-3.5" />,
  };

  return (
    <div className="space-y-4 py-4">
      
      {/* Category Pills Scrollable */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs">
        <button
          onClick={() => onSelectCategory('all')}
          className={`px-3.5 py-2 rounded-lg font-bold uppercase font-mono tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 ${
            selectedCategory === 'all'
              ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
              : 'bg-white dark:bg-[#16161A] text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-white/5 hover:border-cyan-500/30 hover:text-white'
          }`}
        >
          <span>All Categories</span>
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3.5 py-2 rounded-lg font-bold font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 ${
              selectedCategory === cat.id
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/40 shadow-sm'
                : 'bg-white dark:bg-[#16161A] text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-white/5 hover:border-cyan-500/30 hover:text-white'
            }`}
          >
            {categoryIcons[cat.id]}
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Secondary Controls Line (Pricing, Student Filter, Sorting, View Toggle) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-white/5 text-xs">
        
        {/* Left Filters */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Pricing Selector */}
          <div className="flex items-center gap-1 bg-white dark:bg-[#16161A] p-1 rounded-lg border border-slate-200 dark:border-white/5">
            {(['all', 'Free', 'Freemium', 'Open Source', 'Paid'] as const).map((p) => (
              <button
                key={p}
                onClick={() => onSelectPricing(p)}
                className={`px-2.5 py-1 rounded font-mono text-[10px] uppercase font-bold transition-all ${
                  selectedPricing === p
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {p === 'all' ? 'All Pricing' : p}
              </button>
            ))}
          </div>

          {/* Student Toggle */}
          <button
            onClick={onToggleStudentOnly}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase font-bold border transition-all ${
              studentOnly
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                : 'bg-white dark:bg-[#16161A] text-zinc-400 border-slate-200 dark:border-white/5 hover:border-cyan-500/30'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Student Deals Only</span>
            {studentOnly && <Check className="w-3 h-3 text-emerald-400" />}
          </button>
        </div>

        {/* Right Sort & View Controls */}
        <div className="flex items-center gap-3">
          
          <div className="text-zinc-400 font-mono text-[10px] uppercase tracking-wider hidden sm:block">
            Found <strong className="text-cyan-400">{totalResultsCount}</strong> Verified Platforms
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="text-zinc-500 uppercase">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => onSelectSortBy(e.target.value as any)}
              className="bg-white dark:bg-[#16161A] border border-slate-200 dark:border-white/10 rounded-lg px-2.5 py-1 text-slate-700 dark:text-zinc-200 font-bold focus:outline-none focus:border-cyan-500/40"
            >
              <option value="featured">Featured First</option>
              <option value="rating">Top Rated ★</option>
              <option value="reviews">Most Reviews</option>
              <option value="alphabetical">Alphabetical (A-Z)</option>
            </select>
          </div>

          {/* Grid vs Dense List Toggle */}
          <div className="flex items-center bg-white dark:bg-[#16161A] p-1 rounded-lg border border-slate-200 dark:border-white/5">
            <button
              onClick={() => setDenseView(false)}
              className={`p-1 rounded transition-all ${!denseView ? 'bg-cyan-500/10 text-cyan-400' : 'text-zinc-500 hover:text-white'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setDenseView(true)}
              className={`p-1 rounded transition-all ${denseView ? 'bg-cyan-500/10 text-cyan-400' : 'text-zinc-500 hover:text-white'}`}
              title="Compact List View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
