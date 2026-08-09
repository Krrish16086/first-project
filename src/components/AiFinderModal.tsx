import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  Loader2,
  CheckCircle2,
  ExternalLink,
  Target,
  Brain,
  GraduationCap,
  Rocket,
  Code,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Website, AIRecommendationResponse, RecommendedWebsiteMatch } from '../types';

interface AiFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  allWebsites: Website[];
  onSelectWebsite: (website: Website) => void;
}

export const AiFinderModal: React.FC<AiFinderModalProps> = ({
  isOpen,
  onClose,
  allWebsites,
  onSelectWebsite,
}) => {
  if (!isOpen) return null;
  const [prompt, setPrompt] = useState('');
  const [role, setRole] = useState('student');
  const [skillLevel, setSkillLevel] = useState('intermediate');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIRecommendationResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const presets = [
    'I want to master Data Structures & Algorithms for Google software engineering interviews.',
    'Best free platforms for open-source AI models, datasets, and cloud notebooks.',
    'Free university computer science courses with problem sets and solution keys.',
    'Top hackathons to win cash prizes and pitch startups to investors.',
  ];

  const handleGenerateRecommendation = async (userPrompt?: string) => {
    const queryToUse = userPrompt || prompt;
    if (!queryToUse.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setAiResult(null);

    try {
      const res = await fetch('/api/v1/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryToUse,
          category: 'all',
          limit: 10,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch AI recommendations');
      }

      const data = await res.json();
      // Map new match API response to what the UI expects
      setAiResult({
        summary: `Found ${data.results.length} highly relevant matches for "${queryToUse}".`,
        recommendations: data.results.map((r: any) => ({
          websiteId: r.id,
          websiteName: r.title,
          matchScore: r.relevanceScore,
          reason: r.matchReasons.join(', ') || r.description,
          keyBenefit: r.description
        })),
        actionableRoadmap: []
      });
    } catch (err) {
      console.error('AI Matcher Error:', err);
      setErrorMsg('Could not fetch recommendation right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getWebsiteObject = (id: string, name: string): Website | undefined => {
    return allWebsites.find((w) => w.id === id || w.name.toLowerCase() === name.toLowerCase());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-3xl my-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/20 text-yellow-300">
              <Sparkles className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                “Find the Best Website for Me”
              </h2>
              <p className="text-xs text-indigo-200">
                Powered by Gemini 3.6 Flash • Smart Multi-Dimensional Discovery
              </p>
            </div>
          </div>
        </div>

        {/* Modal Form or Results */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Controls Form */}
          <div className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                  Your Primary Role
                </label>
                <div className="flex flex-wrap gap-2">
                  {['student', 'developer', 'researcher', 'founder'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize border transition-all ${
                        role === r
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                  Skill Level
                </label>
                <div className="flex flex-wrap gap-2">
                  {['beginner', 'intermediate', 'advanced'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSkillLevel(s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize border transition-all ${
                        skillLevel === s
                          ? 'bg-purple-600 text-white border-purple-600 shadow-md'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Prompt Input */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                What are you trying to accomplish or learn?
              </label>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. I'm a CS sophomore preparing for software engineering internships and looking for free coding platforms and hackathons..."
                  rows={3}
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Presets */}
            <div>
              <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">
                Or try a popular query:
              </div>
              <div className="flex flex-wrap gap-2">
                {presets.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPrompt(p);
                      handleGenerateRecommendation(p);
                    }}
                    className="text-left text-xs p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200/60 dark:border-slate-700/60"
                  >
                    💡 {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit CTA */}
            <button
              onClick={() => handleGenerateRecommendation()}
              disabled={loading || !prompt.trim()}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-sm shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing Global Websites with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>Generate Personalized Website Recommendations</span>
                </>
              )}
            </button>

          </div>

          {errorMsg && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs text-center font-medium">
              {errorMsg}
            </div>
          )}

          {/* Results Display */}
          {aiResult && (
            <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-6 animate-in fade-in slide-in-from-bottom-4">
              
              {/* Summary Header */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200/60 dark:border-blue-800/60">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-600 dark:text-blue-400 mb-1">
                  <Brain className="w-4 h-4" /> AI Analysis Summary
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {aiResult.summary}
                </p>
              </div>

              {/* Recommended Website Cards */}
              <div>
                <h3 className="text-sm uppercase tracking-wider font-extrabold text-slate-400 mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-purple-500" /> Top Matched Websites
                </h3>

                <div className="space-y-3">
                  {aiResult.recommendations.map((rec, idx) => {
                    const realSite = getWebsiteObject(rec.websiteId, rec.websiteName);

                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 hover:border-blue-500 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2.5">
                            <span className="flex items-center justify-center min-w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs">
                              #{idx + 1}
                            </span>
                            <h4 className="text-base font-bold text-slate-900 dark:text-white">
                              {rec.websiteName}
                            </h4>
                            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                              {rec.matchScore}% Match
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                            {rec.reason}
                          </p>

                          <div className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                            💡 Key Benefit: {rec.keyBenefit}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          {realSite && (
                            <button
                              onClick={() => onSelectWebsite(realSite)}
                              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 transition-all"
                            >
                              Profile
                            </button>
                          )}

                          <a
                            href={realSite ? realSite.url : `https://google.com/search?q=${encodeURIComponent(rec.websiteName)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all"
                          >
                            <span>Visit Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actionable Roadmap */}
              {aiResult.actionableRoadmap && aiResult.actionableRoadmap.length > 0 && (
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-2">
                  <h4 className="text-xs font-extrabold uppercase text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
                    <Rocket className="w-4 h-4" /> Recommended Action Roadmap
                  </h4>

                  <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {aiResult.actionableRoadmap.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="font-mono font-bold text-purple-500 shrink-0">
                          Step {sIdx + 1}:
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
