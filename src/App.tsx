/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Website, CategoryId, PricingType, User, UserRole, WebsiteSubmissionInput } from './types';
import { INITIAL_WEBSITES } from './data/websites';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { WebsiteCard } from './components/WebsiteCard';
import { WebsiteDetailModal } from './components/WebsiteDetailModal';
import { AiFinderModal } from './components/AiFinderModal';
import { RepositoryContextModal } from './components/RepositoryContextModal';
import { StudentRecommendationsSection } from './components/StudentRecommendationsSection';
import { SubmitWebsiteModal } from './components/SubmitWebsiteModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { Footer } from './components/Footer';
import { Sparkles, Heart, Search, GraduationCap, Globe2 } from 'lucide-react';

export default function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('wbw_dark_mode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('wbw_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Websites State & Sync with Backend API
  const [websites, setWebsites] = useState<Website[]>(() => {
    const saved = localStorage.getItem('wbw_websites');
    return saved ? JSON.parse(saved) : INITIAL_WEBSITES;
  });

  // Fetch verified & pending websites on initial mount
  useEffect(() => {
    fetch('/api/websites?status=all')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.websites) && data.websites.length > 0) {
          setWebsites(data.websites);
        }
      })
      .catch((err) => {
        console.warn('Backend websites sync warning:', err);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem('wbw_websites', JSON.stringify(websites));
  }, [websites]);

  // Current User & Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('wbw_favorites');
    return saved ? JSON.parse(saved) : ['github', 'leetcode', 'huggingface', 'arxiv'];
  });

  useEffect(() => {
    localStorage.setItem('wbw_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const [currentUser, setCurrentUser] = useState<User>({
    id: 'u1',
    name: 'Dev User',
    email: 'user@example.com',
    role: 'developer',
    avatar: 'D',
    favorites,
    submittedWebsiteIds: [],
  });

  const handleSetUserRole = (role: UserRole) => {
    setCurrentUser((prev) => ({
      ...prev,
      role,
      name: role === 'admin' ? 'Admin Curator' : `${role.charAt(0).toUpperCase() + role.slice(1)} User`,
    }));
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Filter & Search State
  const [activeTab, setActiveTab] = useState<string>('explore'); // 'explore' | 'student' | 'favorites'
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedPricing, setSelectedPricing] = useState<PricingType | 'all'>('all');
  const [studentOnly, setStudentOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'reviews' | 'alphabetical'>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [denseView, setDenseView] = useState<boolean>(false);

  // Modals State
  const [isAiFinderOpen, setIsAiFinderOpen] = useState<boolean>(false);
  const [isRepoContextOpen, setIsRepoContextOpen] = useState<boolean>(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState<boolean>(false);
  const [selectedWebsiteDetails, setSelectedWebsiteDetails] = useState<Website | null>(null);

  // Filtered Websites Computation
  const filteredWebsites = useMemo(() => {
    let result = websites.filter((w) => w.status === 'approved');

    // Favorites tab filter
    if (activeTab === 'favorites') {
      result = result.filter((w) => favorites.includes(w.id));
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((w) => w.category === selectedCategory);
    }

    // Pricing filter
    if (selectedPricing !== 'all') {
      result = result.filter((w) => w.pricing === selectedPricing);
    }

    // Student recommended filter
    if (studentOnly) {
      result = result.filter((w) => w.studentRecommended);
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q) ||
          w.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.rating - a.rating;
      }
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      if (sortBy === 'alphabetical') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [websites, activeTab, favorites, selectedCategory, selectedPricing, studentOnly, searchQuery, sortBy]);

  // Handle New Website Nomination Submission via Backend REST API
  const handleSubmitWebsite = async (input: WebsiteSubmissionInput) => {
    try {
      const res = await fetch('/api/nominations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.nomination) {
          setWebsites((prev) => [data.nomination, ...prev]);
        }
      } else {
        // Fallback local update
        const newSite: Website = {
          id: `custom_${Date.now()}`,
          name: input.name,
          description: input.description,
          longDescription: `${input.description} Nominated for inclusion in ContextX platform index.`,
          category: input.category,
          subcategories: [input.category],
          tags: input.tags,
          url: input.url,
          logoUrl: `https://${input.url.replace(/^https?:\/\//, '').split('/')[0]}/favicon.ico`,
          bgGradient: 'from-blue-600 to-indigo-800',
          rating: 4.8,
          reviewCount: 120,
          pricing: input.pricing,
          featured: false,
          trending: true,
          studentRecommended: true,
          verified: true,
          keyFeatures: ['Verified Web Official Platform', 'User Nominated Discovery', 'Fast Global Access'],
          targetAudience: ['Developers', 'Students', 'Researchers'],
          pros: [input.reasonToFeature || 'High value utility resource'],
          cons: ['New community listing'],
          yearFounded: new Date().getFullYear(),
          submitter: input.submitterName || 'Community Member',
          status: 'pending',
          createdAt: new Date().toISOString().split('T')[0],
        };
        setWebsites((prev) => [newSite, ...prev]);
      }
    } catch (err) {
      console.error('Failed to submit nomination via API:', err);
    }
  };

  // Admin Actions with Backend Sync
  const handleApproveWebsite = async (websiteId: string) => {
    try {
      await fetch(`/api/nominations/${websiteId}/approve`, { method: 'POST' });
    } catch (err) {
      console.error('Approve nomination API error:', err);
    }
    setWebsites((prev) => prev.map((w) => (w.id === websiteId ? { ...w, status: 'approved', verified: true } : w)));
  };

  const handleRejectWebsite = async (websiteId: string) => {
    try {
      await fetch(`/api/nominations/${websiteId}/reject`, { method: 'POST' });
    } catch (err) {
      console.error('Reject nomination API error:', err);
    }
    setWebsites((prev) => prev.filter((w) => w.id !== websiteId));
  };

  const handleToggleWebsiteFlag = async (websiteId: string, flag: 'featured' | 'studentRecommended' | 'verified') => {
    const target = websites.find((w) => w.id === websiteId);
    if (!target) return;
    const newValue = !target[flag];

    setWebsites((prev) =>
      prev.map((w) => (w.id === websiteId ? { ...w, [flag]: newValue } : w))
    );

    try {
      await fetch(`/api/websites/${websiteId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [flag]: newValue }),
      });
    } catch (err) {
      console.error('Toggle website flag API error:', err);
    }
  };

  const handleDeleteWebsite = async (websiteId: string) => {
    try {
      await fetch(`/api/websites/${websiteId}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Delete website API error:', err);
    }
    setWebsites((prev) => prev.filter((w) => w.id !== websiteId));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090A0F] text-slate-900 dark:text-[#F0F6FC] transition-colors duration-300 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentUser={currentUser}
        setCurrentUserRole={handleSetUserRole}
        favoritesCount={favorites.length}
        onOpenAiFinder={() => setIsAiFinderOpen(true)}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
        onOpenAdminDashboard={() => setIsAdminDashboardOpen(true)}
        onOpenRepoContext={() => setIsRepoContextOpen(true)}
        onSelectStudentTab={() => setActiveTab('student')}
        onOpenFavoritesTab={() => setActiveTab('favorites')}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenAiFinder={() => setIsAiFinderOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('explore');
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalSites={websites.filter((w) => w.status === 'approved').length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Navigation Mode Banner */}
        {activeTab === 'student' ? (
          <StudentRecommendationsSection
            allWebsites={websites}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectDetails={(w) => setSelectedWebsiteDetails(w)}
          />
        ) : (
          <>
            {/* Filter Controls Bar */}
            <FilterBar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              selectedPricing={selectedPricing}
              onSelectPricing={setSelectedPricing}
              studentOnly={studentOnly}
              onToggleStudentOnly={() => setStudentOnly(!studentOnly)}
              sortBy={sortBy}
              onSelectSortBy={setSortBy}
              denseView={denseView}
              setDenseView={setDenseView}
              totalResultsCount={filteredWebsites.length}
            />

            {/* Empty Favorites state */}
            {activeTab === 'favorites' && filteredWebsites.length === 0 && (
              <div className="py-16 text-center space-y-3 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 my-6">
                <Heart className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
                <h3 className="text-lg font-bold">No Favorites Saved Yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Click the heart icon on any website card in the directory to save it to your personal favorites collection.
                </p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-bold"
                >
                  Browse Global Directory
                </button>
              </div>
            )}

            {/* Empty Search state */}
            {activeTab !== 'favorites' && filteredWebsites.length === 0 && (
              <div className="py-16 text-center space-y-3 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 my-6">
                <Search className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
                <h3 className="text-lg font-bold">No Websites Found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  No websites matched your current search filters. Try clearing your category or pricing filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedPricing('all');
                    setSearchQuery('');
                    setStudentOnly(false);
                  }}
                  className="px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-bold"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Website Cards Grid / List */}
            {filteredWebsites.length > 0 && (
              <div className={denseView ? 'space-y-3 py-4' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4'}>
                {filteredWebsites.map((site) => (
                  <WebsiteCard
                    key={site.id}
                    website={site}
                    isFavorite={favorites.includes(site.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectDetails={(w) => setSelectedWebsiteDetails(w)}
                    denseView={denseView}
                  />
                ))}
              </div>
            )}
          </>
        )}

      </main>

      {/* Website Detail Slide-over Modal */}
      <WebsiteDetailModal
        website={selectedWebsiteDetails}
        onClose={() => setSelectedWebsiteDetails(null)}
        isFavorite={selectedWebsiteDetails ? favorites.includes(selectedWebsiteDetails.id) : false}
        onToggleFavorite={handleToggleFavorite}
        allWebsites={websites}
        onSelectRelated={(w) => setSelectedWebsiteDetails(w)}
        currentUser={currentUser}
      />

      {/* AI Recommendation Finder Modal */}
      <AiFinderModal
        isOpen={isAiFinderOpen}
        onClose={() => setIsAiFinderOpen(false)}
        allWebsites={websites}
        onSelectWebsite={(w) => {
          setIsAiFinderOpen(false);
          setSelectedWebsiteDetails(w);
        }}
      />

      <RepositoryContextModal
        isOpen={isRepoContextOpen}
        onClose={() => setIsRepoContextOpen(false)}
      />

      {/* Submit Website Modal */}
      <SubmitWebsiteModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onSubmitWebsite={handleSubmitWebsite}
      />

      {/* Admin Dashboard Modal */}
      <AdminDashboardModal
        isOpen={isAdminDashboardOpen}
        onClose={() => setIsAdminDashboardOpen(false)}
        websites={websites}
        onApproveWebsite={handleApproveWebsite}
        onRejectWebsite={handleRejectWebsite}
        onToggleWebsiteFlag={handleToggleWebsiteFlag}
        onDeleteWebsite={handleDeleteWebsite}
      />

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('explore');
        }}
        onOpenAiFinder={() => setIsAiFinderOpen(true)}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
      />

    </div>
  );
}
