import React from 'react';
import {
  GraduationCap,
  Sparkles,
  Gift,
  BookOpen,
  Award,
  Code2,
  ExternalLink,
  CheckCircle,
  Zap,
} from 'lucide-react';
import { Website } from '../types';
import { WebsiteCard } from './WebsiteCard';

interface StudentRecommendationsSectionProps {
  allWebsites: Website[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectDetails: (website: Website) => void;
}

export const StudentRecommendationsSection: React.FC<StudentRecommendationsSectionProps> = ({
  allWebsites,
  favorites,
  onToggleFavorite,
  onSelectDetails,
}) => {
  const studentSites = allWebsites.filter((w) => w.studentRecommended);

  const studentPerks = [
    {
      title: 'GitHub Student Developer Pack',
      provider: 'GitHub',
      value: '$200+ Free Credits',
      desc: 'Free access to GitHub Copilot, Namecheap domain, JetBrains IDEs, DigitalOcean credits, and Canva Pro.',
      url: 'https://education.github.com/pack',
      bg: 'from-blue-600 to-indigo-800',
    },
    {
      title: 'Notion Personal Pro for Education',
      provider: 'Notion',
      value: '100% Free Forever',
      desc: 'Unlimited file uploads, version history, and collaborator workspace for college email address holders.',
      url: 'https://www.notion.so/product/notion-for-education',
      bg: 'from-zinc-800 to-slate-900',
    },
    {
      title: 'Coursera Financial Aid',
      provider: 'Coursera',
      value: 'Free Verified Certificates',
      desc: '100% tuition coverage for students to complete university professional certificates from Stanford and Google.',
      url: 'https://www.coursera.org',
      bg: 'from-blue-700 to-cyan-800',
    },
    {
      title: 'Figma Education Plan',
      provider: 'Figma',
      value: 'Free Pro Workspace',
      desc: 'Full team multiplayer features, unlimited files, and FigJam boards for design students and educators.',
      url: 'https://www.figma.com/education/',
      bg: 'from-purple-600 to-pink-600',
    },
  ];

  return (
    <div className="space-y-10 py-6">
      
      {/* Student Header Banner */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-950 via-[#101F1B] to-[#090A0F] text-white relative overflow-hidden border border-emerald-500/20 shadow-2xl">
        <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span>Student & University Portal</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Supercharge Your Academic & Tech Journey
          </h2>

          <p className="text-sm text-zinc-300 leading-relaxed font-normal">
            Handpicked websites with 100% free courses, open-access research repositories, hackathon prize pools, and verified college developer perks.
          </p>
        </div>
      </div>

      {/* Free Student Developer Packs Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Gift className="w-5 h-5 text-emerald-500" />
              <span>Free Student Perks & Software Packs</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Claim over $1,000+ in free developer tooling with your student email (.edu)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {studentPerks.map((perk, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl bg-gradient-to-br ${perk.bg} text-white flex flex-col justify-between shadow-lg hover:scale-[1.02] transition-all`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono opacity-80 mb-2">
                  <span>{perk.provider}</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/20 font-bold">{perk.value}</span>
                </div>
                <h4 className="text-base font-bold mb-1.5">{perk.title}</h4>
                <p className="text-xs opacity-90 leading-relaxed">{perk.desc}</p>
              </div>

              <a
                href={perk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/20 transition-all"
              >
                <span>Claim Perk</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Websites for Students */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Verified Student Recommended Websites ({studentSites.length})</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Top rated platforms for computer science fundamentals, algorithm prep, and research papers
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studentSites.map((site) => (
            <WebsiteCard
              key={site.id}
              website={site}
              isFavorite={favorites.includes(site.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectDetails={onSelectDetails}
            />
          ))}
        </div>
      </div>

    </div>
  );
};
