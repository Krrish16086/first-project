import React from 'react';
import {
  ExternalLink,
  Heart,
  Star,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  ChevronRight,
  Info,
} from 'lucide-react';
import { Website } from '../types';
import { motion } from 'motion/react';

interface WebsiteCardProps {
  website: Website;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectDetails: (website: Website) => void;
  denseView?: boolean;
}

export const WebsiteCard: React.FC<WebsiteCardProps> = ({
  website,
  isFavorite,
  onToggleFavorite,
  onSelectDetails,
  denseView = false,
}) => {
  const getPricingBadge = (pricing: Website['pricing']) => {
    switch (pricing) {
      case 'Free':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Freemium':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'Open Source':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Paid':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/30';
    }
  };

  if (denseView) {
    return (
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="group relative flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#16161A] border border-slate-200 dark:border-white/5 hover:border-cyan-500/40 transition-all shadow-sm"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white bg-gradient-to-br ${website.bgGradient} shrink-0 overflow-hidden`}>
            <img
              src={website.logoUrl}
              alt={website.name}
              className="w-6 h-6 object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <span className="text-sm uppercase font-black">{website.name.charAt(0)}</span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-cyan-400 transition-colors">
                {website.name}
              </h3>
              {website.verified && <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
              <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${getPricingBadge(website.pricing)}`}>
                {website.pricing}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate max-w-md">
              {website.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1 text-xs font-mono font-bold text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{website.rating}</span>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleFavorite(website.id)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-zinc-400"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectDetails(website)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-zinc-400 hover:text-white"
          >
            <Info className="w-4 h-4" />
          </motion.button>

          <a
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-black transition-all"
          >
            <span>Visit</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#16161A] border border-slate-200 dark:border-white/5 p-5 shadow-sm hover:shadow-xl hover:shadow-cyan-500/5 hover:border-cyan-500/40 transition-all duration-200 h-full"
    >
      
      {/* Card Top */}
      <div>
        <div className="flex items-start justify-between gap-3">
          
          {/* Logo & Info */}
          <div className="flex items-center gap-3">
            <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white bg-gradient-to-br ${website.bgGradient} shadow-md overflow-hidden shrink-0`}>
              <img
                src={website.logoUrl}
                alt={website.name}
                className="w-7 h-7 object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="text-base font-extrabold uppercase">{website.name.charAt(0)}</span>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                  {website.name}
                </h3>
                {website.verified && (
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" title="Verified Official Website" />
                )}
              </div>

              <div className="flex items-center gap-2 mt-0.5">
                <div className="flex items-center gap-1 text-xs font-mono font-semibold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{website.rating}</span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    ({(website.reviewCount / 1000).toFixed(1)}k)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Favorite */}
          <div className="flex items-center gap-2">
            <span className={`text-[9px] font-mono uppercase font-bold px-2.5 py-0.5 rounded border ${getPricingBadge(website.pricing)}`}>
              {website.pricing}
            </span>

            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => onToggleFavorite(website.id)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-all text-zinc-400 hover:text-rose-500"
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart className={`w-4 h-4 transition-transform ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </motion.button>
          </div>
        </div>

        {/* Badges line if Student Recommended or Trending */}
        <div className="flex items-center gap-2 mt-3 text-[10px] font-mono uppercase">
          {website.studentRecommended && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
              <GraduationCap className="w-3 h-3" />
              Student Choice
            </span>
          )}
          {website.trending && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold">
              <Sparkles className="w-3 h-3" />
              Trending
            </span>
          )}
        </div>

        {/* Description */}
        <p className="mt-3 text-xs text-slate-600 dark:text-zinc-300 leading-relaxed line-clamp-2 font-normal">
          {website.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {website.tags.slice(0, 4).map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-white/5"
            >
              #{tag}
            </span>
          ))}
          {website.tags.length > 4 && (
            <span className="text-[10px] font-mono text-zinc-500 self-center">
              +{website.tags.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="flex items-center justify-between gap-2 mt-5 pt-3 border-t border-slate-100 dark:border-white/5">
        <button
          onClick={() => onSelectDetails(website)}
          className="text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-cyan-400 flex items-center gap-1 transition-colors uppercase font-mono tracking-wider text-[11px]"
        >
          <span>View Profile</span>
          <ChevronRight className="w-3 h-3" />
        </button>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={website.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-cyan-400 text-white dark:text-black transition-all"
        >
          <span>Visit Official Site</span>
          <ExternalLink className="w-3 h-3" />
        </motion.a>
      </div>

    </motion.div>
  );
};
