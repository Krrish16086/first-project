import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Star,
  ShieldCheck,
  Heart,
  Check,
  ThumbsUp,
  GraduationCap,
  Sparkles,
  Share2,
  MessageSquare,
  Building,
  Tag,
  AlertCircle,
  Copy,
  CheckCircle,
} from 'lucide-react';
import { Website, Review, User } from '../types';

interface WebsiteDetailModalProps {
  website: Website | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  allWebsites: Website[];
  onSelectRelated: (website: Website) => void;
  currentUser: User;
}

export const WebsiteDetailModal: React.FC<WebsiteDetailModalProps> = ({
  website,
  onClose,
  isFavorite,
  onToggleFavorite,
  allWebsites,
  onSelectRelated,
  currentUser,
}) => {
  if (!website) return null;
  const [copiedLink, setCopiedLink] = useState(false);
  const [userRating, setUserRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // Load reviews from backend when website changes
  React.useEffect(() => {
    if (!website) return;
    setLoadingReviews(true);
    fetch(`/api/websites/${website.id}/reviews`)
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        } else {
          // Default initial reviews fallback if none exist yet
          setReviews([
            {
              id: 'r1',
              websiteId: website.id,
              userName: 'Alex Rivers',
              userAvatar: 'A',
              userRole: 'Senior Software Engineer',
              rating: 5,
              comment: `Indispensable tool in my daily tech workflow. The quality and uptime of ${website.name} are unbeatable.`,
              date: '2 days ago',
            },
            {
              id: 'r2',
              websiteId: website.id,
              userName: 'Priya Sharma',
              userAvatar: 'P',
              userRole: 'CS Master’s Student',
              rating: 5,
              comment: `Saved me dozens of hours during my coursework. Highly recommended for students!`,
              date: '1 week ago',
            },
          ]);
        }
      })
      .catch((err) => {
        console.warn('Failed to load reviews from API:', err);
      })
      .finally(() => setLoadingReviews(false));
  }, [website]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(website.url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    try {
      const res = await fetch(`/api/websites/${website.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: currentUser.name,
          userAvatar: currentUser.name.charAt(0),
          userRole: currentUser.role.toUpperCase(),
          rating: userRating,
          comment: reviewComment.trim(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReviews([data.review, ...reviews]);
        setReviewComment('');
      } else {
        // Fallback local update if API error
        const newRev: Review = {
          id: Date.now().toString(),
          websiteId: website.id,
          userName: currentUser.name,
          userAvatar: currentUser.name.charAt(0),
          userRole: currentUser.role.toUpperCase(),
          rating: userRating,
          comment: reviewComment.trim(),
          date: 'Just now',
        };
        setReviews([newRev, ...reviews]);
        setReviewComment('');
      }
    } catch (err) {
      console.error('Error posting review:', err);
    }
  };

  const relatedSites = allWebsites
    .filter((w) => w.category === website.category && w.id !== website.id)
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-3xl my-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            
            {/* Header Hero Cover */}
        <div className={`relative p-6 sm:p-8 bg-gradient-to-r ${website.bgGradient} text-white`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-2 flex items-center justify-center shrink-0 shadow-lg">
                <img
                  src={website.logoUrl}
                  alt={website.name}
                  className="w-10 h-10 object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="text-2xl font-bold uppercase">{website.name.charAt(0)}</span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-extrabold">{website.name}</h2>
                  {website.verified && <ShieldCheck className="w-5 h-5 text-cyan-400" title="Verified Official Website" />}
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Founded in {website.yearFounded} • {website.category.toUpperCase()} • {website.pricing}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => onToggleFavorite(website.id)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all"
                title={isFavorite ? 'Remove Favorite' : 'Save Favorite'}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>

              <button
                onClick={handleCopyLink}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all"
                title="Share link"
              >
                {copiedLink ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <Share2 className="w-5 h-5" />}
              </button>

              <a
                href={website.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs bg-white text-slate-900 hover:bg-slate-100 shadow-xl transition-all hover:scale-105"
              >
                <span>Visit Official Site</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[70vh] overflow-y-auto">
          
          {/* Rating and Badges Overview */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-500 font-bold text-lg">
                <Star className="w-5 h-5 fill-amber-400" />
                <span>{website.rating}</span>
                <span className="text-xs text-slate-400 font-normal">/ 5.0</span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {(website.reviewCount).toLocaleString()} Global Reviews
              </span>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                {website.pricing}
              </span>
              {website.studentRecommended && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5" /> Student Recommended
                </span>
              )}
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h3 className="text-sm uppercase tracking-wider font-extrabold text-slate-400 mb-2">
              Platform Overview
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {website.longDescription}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-sm uppercase tracking-wider font-extrabold text-slate-400 mb-3">
              Key Capabilities & Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {website.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/50">
              <h4 className="text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mb-2">
                <ThumbsUp className="w-4 h-4" /> Pros
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {website.pros.map((p, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/50">
              <h4 className="text-xs font-extrabold uppercase text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-2">
                <AlertCircle className="w-4 h-4" /> Considerations
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {website.cons.map((c, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <h3 className="text-sm uppercase tracking-wider font-extrabold text-slate-400 mb-2">
              Designed For
            </h3>
            <div className="flex flex-wrap gap-2">
              {website.targetAudience.map((aud, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {aud}
                </span>
              ))}
            </div>
          </div>

          {/* Related Websites */}
          {relatedSites.length > 0 && (
            <div>
              <h3 className="text-sm uppercase tracking-wider font-extrabold text-slate-400 mb-3">
                Top Alternatives in {website.category.toUpperCase()}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedSites.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelated(rel)}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 cursor-pointer hover:border-blue-500 transition-all text-xs space-y-1"
                  >
                    <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                      <span className="truncate">{rel.name}</span>
                      <span className="text-amber-500 flex items-center text-[10px]">★ {rel.rating}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {rel.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* User Reviews Section */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
            <h3 className="text-sm uppercase tracking-wider font-extrabold text-slate-400 mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-500" />
              <span>Community Discussion ({reviews.length})</span>
            </h3>

            {/* Add Review Form */}
            <form onSubmit={handleAddReview} className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Leave a verified review as {currentUser.name} ({currentUser.role})
                </span>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setUserRating(s)}
                      className="text-amber-400"
                    >
                      <Star className={`w-4 h-4 ${s <= userRating ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience, pros/cons, or tips for using this website..."
                rows={2}
                className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!reviewComment.trim()}
                  className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-xs transition-all"
                >
                  Post Review
                </button>
              </div>
            </form>

            {/* Review Cards */}
            <div className="space-y-3">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-[10px]">
                        {rev.userAvatar}
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">{rev.userName}</span>
                      <span className="text-[10px] text-slate-400">({rev.userRole})</span>
                    </div>

                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{rev.rating}.0</span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300">{rev.comment}</p>
                  <div className="text-[10px] text-slate-400">{rev.date}</div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
