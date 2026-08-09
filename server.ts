import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { INITIAL_WEBSITES } from './src/data/websites.js';
import { Website, Review, WebsiteSubmissionInput } from './src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database Store (Bootstrapped with INITIAL_WEBSITES)
let websitesDatabase: Website[] = [...INITIAL_WEBSITES];

// In-Memory Reviews Store
let reviewsDatabase: Record<string, Review[]> = {
  github: [
    {
      id: 'r_gh_1',
      websiteId: 'github',
      userName: 'Sarah Chen',
      userAvatar: 'S',
      userRole: 'Staff Engineer @ TechCorp',
      rating: 5,
      comment: 'Essential for every modern developer. GitHub Actions and Copilot make development seamless.',
      date: '2026-02-01',
    },
    {
      id: 'r_gh_2',
      websiteId: 'github',
      userName: 'Marcus Vance',
      userAvatar: 'M',
      userRole: 'Open Source Maintainer',
      rating: 5,
      comment: 'The GitHub Student Developer Pack gave me $10,000+ in free cloud credits during college!',
      date: '2026-02-04',
    },
  ],
  leetcode: [
    {
      id: 'r_lc_1',
      websiteId: 'leetcode',
      userName: 'Devon Wright',
      userAvatar: 'D',
      userRole: 'CS Graduate',
      rating: 5,
      comment: 'Landed my software engineer role at Meta using LeetCode top 150 tagged interview questions.',
      date: '2026-01-28',
    },
  ],
};

// Global Analytics Counter
let aiQueriesProcessedCount = 1420;

// Initialize Gemini Client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        aiClient = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build-contextx',
            },
          },
        });
      } catch (err) {
        console.error('Failed to initialize GoogleGenAI client:', err);
      }
    }
  }
  return aiClient;
}

// ==========================================
// API ROUTES
// ==========================================

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'ContextX Engine v2.0',
    timestamp: new Date().toISOString(),
  });
});

// 2. Global Platform Statistics
app.get('/api/stats', (req, res) => {
  const approved = websitesDatabase.filter((w) => w.status === 'approved');
  const pending = websitesDatabase.filter((w) => w.status === 'pending');
  const studentDeals = approved.filter((w) => w.studentRecommended);
  
  const totalReviews = Object.values(reviewsDatabase).reduce((acc, curr) => acc + curr.length, 0);

  res.json({
    totalVerifiedPlatforms: approved.length,
    pendingSubmissionsCount: pending.length,
    totalStudentDeals: studentDeals.length,
    totalReviewsCount: totalReviews + 8540, // Base review count + user added
    aiQueriesProcessed: aiQueriesProcessedCount,
    uptimePercentage: '99.98%',
  });
});

// 3. Get All Websites (With Filtering, Search & Sorting)
app.get('/api/websites', (req, res) => {
  try {
    const { category, pricing, studentOnly, search, sortBy, status } = req.query;

    let results = websitesDatabase.filter((w) => {
      // By default show approved sites unless requested otherwise
      const targetStatus = status ? (status as string) : 'approved';
      if (status !== 'all' && w.status !== targetStatus) return false;

      // Category filter
      if (category && category !== 'all' && w.category !== category) return false;

      // Pricing filter
      if (pricing && pricing !== 'all' && w.pricing !== pricing) return false;

      // Student filter
      if (studentOnly === 'true' && !w.studentRecommended) return false;

      // Search term filter
      if (search && typeof search === 'string' && search.trim() !== '') {
        const query = search.toLowerCase().trim();
        const fullText = `${w.name} ${w.description} ${w.category} ${w.tags.join(' ')} ${w.keyFeatures.join(' ')}`.toLowerCase();
        if (!fullText.includes(query)) return false;
      }

      return true;
    });

    // Sorting logic
    if (sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      results.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (sortBy === 'name') {
      results.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'founded') {
      results.sort((a, b) => b.yearFounded - a.yearFounded);
    } else {
      // 'featured' default: featured first, then rating
      results.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.rating - a.rating;
      });
    }

    res.json({
      total: results.length,
      websites: results,
    });
  } catch (error) {
    console.error('Error fetching websites:', error);
    res.status(500).json({ error: 'Failed to retrieve website directory' });
  }
});

// 4. Get Single Website by ID
app.get('/api/websites/:id', (req, res) => {
  const { id } = req.params;
  const site = websitesDatabase.find((w) => w.id === id);

  if (!site) {
    return res.status(404).json({ error: 'Website not found' });
  }

  res.json(site);
});

// 5. Admin Endpoint: Create Website
app.post('/api/websites', (req, res) => {
  try {
    const websiteData: Partial<Website> = req.body;

    if (!websiteData.name || !websiteData.url) {
      return res.status(400).json({ error: 'Website name and valid URL are required.' });
    }

    const newWebsite: Website = {
      id: websiteData.id || `site_${Date.now()}`,
      name: websiteData.name,
      description: websiteData.description || '',
      longDescription: websiteData.longDescription || websiteData.description || '',
      category: websiteData.category || 'coding',
      subcategories: websiteData.subcategories || [websiteData.category || 'coding'],
      tags: websiteData.tags || ['developer', 'tools'],
      url: websiteData.url,
      logoUrl: websiteData.logoUrl || `https://www.google.com/s2/favicons?domain=${websiteData.url}&sz=128`,
      bgGradient: websiteData.bgGradient || 'from-zinc-900 to-slate-800',
      rating: websiteData.rating || 4.8,
      reviewCount: websiteData.reviewCount || 1,
      pricing: websiteData.pricing || 'Free',
      featured: websiteData.featured ?? false,
      trending: websiteData.trending ?? true,
      studentRecommended: websiteData.studentRecommended ?? true,
      verified: true,
      keyFeatures: websiteData.keyFeatures || ['Direct Official Portal'],
      targetAudience: websiteData.targetAudience || ['Developers', 'Students'],
      pros: websiteData.pros || ['Verified official link'],
      cons: websiteData.cons || [],
      yearFounded: websiteData.yearFounded || new Date().getFullYear(),
      status: 'approved',
      createdAt: new Date().toISOString().split('T')[0],
    };

    websitesDatabase.unshift(newWebsite);
    res.status(201).json({ message: 'Website successfully created', website: newWebsite });
  } catch (error) {
    console.error('Error creating website:', error);
    res.status(500).json({ error: 'Failed to create website.' });
  }
});

// 6. Admin Endpoint: Update Website (e.g., flags or approval status)
app.put('/api/websites/:id', (req, res) => {
  const { id } = req.params;
  const index = websitesDatabase.findIndex((w) => w.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Website not found' });
  }

  const existing = websitesDatabase[index];
  const updatedSite: Website = {
    ...existing,
    ...req.body,
  };

  websitesDatabase[index] = updatedSite;
  res.json({ message: 'Website updated successfully', website: updatedSite });
});

// 7. Admin Endpoint: Delete Website
app.delete('/api/websites/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = websitesDatabase.length;
  websitesDatabase = websitesDatabase.filter((w) => w.id !== id);

  if (websitesDatabase.length === initialLength) {
    return res.status(404).json({ error: 'Website not found' });
  }

  res.json({ message: 'Website removed from directory', id });
});

// 8. Reviews Endpoint: Get Reviews for Website
app.get('/api/websites/:id/reviews', (req, res) => {
  const { id } = req.params;
  const reviews = reviewsDatabase[id] || [];
  res.json({ websiteId: id, reviews });
});

// 9. Reviews Endpoint: Add Review for Website
app.post('/api/websites/:id/reviews', (req, res) => {
  const { id } = req.params;
  const { userName, userAvatar, userRole, rating, comment } = req.body;

  if (!userName || !comment || !rating) {
    return res.status(400).json({ error: 'Name, rating, and review comment are required.' });
  }

  const newReview: Review = {
    id: `rev_${Date.now()}`,
    websiteId: id,
    userName,
    userAvatar: userAvatar || userName.charAt(0).toUpperCase(),
    userRole: userRole || 'Developer',
    rating: Number(rating),
    comment: comment.trim(),
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  };

  if (!reviewsDatabase[id]) {
    reviewsDatabase[id] = [];
  }
  reviewsDatabase[id].unshift(newReview);

  // Dynamically update the website rating & review count
  const siteIndex = websitesDatabase.findIndex((w) => w.id === id);
  if (siteIndex !== -1) {
    const site = websitesDatabase[siteIndex];
    const allSiteReviews = reviewsDatabase[id];
    const totalRatingsSum = allSiteReviews.reduce((acc, r) => acc + r.rating, 0);
    const avgRating = Number((totalRatingsSum / allSiteReviews.length).toFixed(1));

    site.rating = avgRating;
    site.reviewCount += 1;
    websitesDatabase[siteIndex] = site;
  }

  res.status(201).json({ message: 'Review added successfully', review: newReview });
});

// 10. Nominations: Get Pending Submissions
app.get('/api/nominations', (req, res) => {
  const pending = websitesDatabase.filter((w) => w.status === 'pending');
  res.json({ count: pending.length, nominations: pending });
});

// 11. Nominations: Submit New Platform Nomination
app.post('/api/nominations', (req, res) => {
  try {
    const input: WebsiteSubmissionInput = req.body;

    if (!input.name || !input.url || !input.description) {
      return res.status(400).json({ error: 'Please fill in website name, URL, and description.' });
    }

    const newNomination: Website = {
      id: `nomination_${Date.now()}`,
      name: input.name,
      description: input.description,
      longDescription: `${input.description}\n\nSubmitted by ${input.submitterName || 'Community Member'} (${input.submitterEmail || 'N/A'}). Reason: ${input.reasonToFeature || 'Great developer resource'}.`,
      category: input.category || 'coding',
      subcategories: [input.category || 'coding'],
      tags: input.tags && input.tags.length > 0 ? input.tags : ['community-nominated'],
      url: input.url.startsWith('http') ? input.url : `https://${input.url}`,
      logoUrl: `https://www.google.com/s2/favicons?domain=${input.url}&sz=128`,
      bgGradient: 'from-cyan-900 to-zinc-900',
      rating: 4.8,
      reviewCount: 1,
      pricing: input.pricing || 'Free',
      featured: false,
      trending: true,
      studentRecommended: true,
      verified: false,
      keyFeatures: ['Community Nominated Platform'],
      targetAudience: ['Developers', 'Researchers', 'Students'],
      pros: ['Submitted via community nomination'],
      cons: [],
      yearFounded: new Date().getFullYear(),
      submitter: input.submitterName || 'Community User',
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };

    websitesDatabase.unshift(newNomination);

    res.status(201).json({
      message: 'Platform nomination submitted successfully! It is pending admin review.',
      nomination: newNomination,
    });
  } catch (error) {
    console.error('Nomination error:', error);
    res.status(500).json({ error: 'Failed to record nomination.' });
  }
});

// 12. Nominations: Approve Nomination
app.post('/api/nominations/:id/approve', (req, res) => {
  const { id } = req.params;
  const site = websitesDatabase.find((w) => w.id === id);

  if (!site) {
    return res.status(404).json({ error: 'Nomination not found' });
  }

  site.status = 'approved';
  site.verified = true;

  res.json({ message: 'Platform nomination approved & added to live directory!', website: site });
});

// 13. Nominations: Reject Nomination
app.post('/api/nominations/:id/reject', (req, res) => {
  const { id } = req.params;
  const site = websitesDatabase.find((w) => w.id === id);

  if (!site) {
    return res.status(404).json({ error: 'Nomination not found' });
  }

  site.status = 'rejected';

  res.json({ message: 'Platform nomination rejected.', website: site });
});

const contextXDatabase = {
  repositories: [] as any[],
  indexedFiles: [] as any[],
};

app.post('/api/v1/match', async (req, res) => {
  const { query, category, limit = 10 } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query is required.' });
  }
  
  // A simple semantic search mock combining the existing directory and indexed code
  const lowerQuery = query.toLowerCase();
  
  // Example matching logic combining existing directory and codebase insights
  const results = websitesDatabase
    .filter(site => site.status === 'approved')
    .map(site => {
      let score = 50;
      const fullText = `${site.name} ${site.description} ${site.tags.join(' ')}`.toLowerCase();
      if (fullText.includes(lowerQuery)) score += 30;
      
      lowerQuery.split(' ').forEach(term => {
        if (term.length > 2 && fullText.includes(term)) score += 5;
      });
      
      return {
        id: site.id,
        title: site.name,
        description: site.description,
        category: site.category,
        technologies: site.tags,
        url: site.url,
        relevanceScore: Math.min(100, score),
        matchReasons: site.tags.slice(0, 3)
      };
    })
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, limit);

  res.json({
    query,
    results
  });
});

app.post('/api/v1/index', (req, res) => {
  const { repositoryUrl } = req.body;
  if (!repositoryUrl) {
    return res.status(400).json({ error: 'repositoryUrl is required.' });
  }
  
  const newRepo = {
    id: `repo_${Date.now()}`,
    url: repositoryUrl,
    status: 'indexed',
    indexedAt: new Date().toISOString()
  };
  contextXDatabase.repositories.push(newRepo);
  
  // Mock file parsing
  contextXDatabase.indexedFiles.push({
    repoId: newRepo.id,
    file: 'src/auth/AuthService.java',
    content: 'public class AuthService {\n  public boolean authenticate(String token) {\n    return true;\n  }\n}'
  });
  
  res.json({ message: 'Repository indexed successfully', repository: newRepo });
});

app.post('/api/v1/context/query', (req, res) => {
  const { repositoryId, query, maxFiles = 10 } = req.body;
  if (!query) return res.status(400).json({ error: 'query is required.' });
  
  const files = contextXDatabase.indexedFiles
    .filter(f => !repositoryId || f.repoId === repositoryId)
    .map(f => ({
      file: f.file,
      startLine: 1,
      endLine: 50,
      content: f.content,
      relevanceScore: 0.95,
      reason: 'Matched keywords in query'
    }));
    
  res.json({
    query,
    context: files,
    estimatedTokens: files.length * 100
  });
});

app.post('/api/v1/sync/webhook', (req, res) => {
  res.json({ message: 'Sync webhook received' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/v1/usage', (req, res) => {
  res.json({ metrics: { totalQueries: aiQueriesProcessedCount, totalIndexed: contextXDatabase.repositories.length } });
});

app.post('/api/v1/resources/:id/save', (req, res) => {
  res.json({ message: 'Resource saved.' });
});

app.post('/api/recommend', async (req, res) => {
  try {
    const { prompt, role = 'developer', goal = '', skillLevel = 'intermediate' } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Please provide a valid search prompt or goal description.' });
    }

    aiQueriesProcessedCount += 1;
    const ai = getGeminiClient();

    // Prepare Approved Websites for AI context
    const directoryOverview = websitesDatabase
      .filter((w) => w.status === 'approved')
      .map((site) => ({
        id: site.id,
        name: site.name,
        category: site.category,
        description: site.description,
        pricing: site.pricing,
        tags: site.tags.slice(0, 5),
        keyFeatures: site.keyFeatures.slice(0, 3),
        studentRecommended: site.studentRecommended,
      }));

    if (ai) {
      try {
        const systemInstruction = `You are "ContextX AI Matcher", the intelligence engine for ContextX (One Codebase. Every AI. The Right Context.).
Your task is to analyze the user's query, role, and skill level, and recommend the best websites and developer tools from our curated directory.

Available Curated Platforms Directory:
${JSON.stringify(directoryOverview, null, 2)}

Instructions:
1. Select 3 to 5 websites from the provided directory that directly solve the user's specific query/goal.
2. For each recommended website, assign a match score (between 85 and 99), a 1-2 sentence tailored reason, and a 1-sentence key benefit.
3. Write a high-level summary overview tailored specifically to their role (${role}) and skill level (${skillLevel}).
4. Provide a 3-step actionable roadmap on how they should use these websites in sequence.
5. Return ONLY valid JSON matching the requested schema.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: `User Query: "${prompt}"\nUser Role: ${role}\nPrimary Goal: ${goal}\nSkill Level: ${skillLevel}`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: {
                  type: Type.STRING,
                  description: 'Encouraging summary explaining the recommendations.',
                },
                recommendations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      websiteId: { type: Type.STRING, description: 'Matching ID from the provided directory' },
                      websiteName: { type: Type.STRING, description: 'Name of the website' },
                      matchScore: { type: Type.NUMBER, description: 'Match score between 80 and 100' },
                      reason: { type: Type.STRING, description: 'Why this site is perfect for the user' },
                      keyBenefit: { type: Type.STRING, description: 'Single key benefit' },
                    },
                    required: ['websiteId', 'websiteName', 'matchScore', 'reason', 'keyBenefit'],
                  },
                },
                actionableRoadmap: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3 sequential steps for best results',
                },
              },
              required: ['summary', 'recommendations', 'actionableRoadmap'],
            },
          },
        });

        if (response.text) {
          const parsedData = JSON.parse(response.text.trim());
          return res.json({
            ...parsedData,
            isAiGenerated: true,
          });
        }
      } catch (geminiError) {
        console.warn('Gemini API call warning, dropping back to heuristic recommendations:', geminiError);
      }
    }

    // Heuristic Fallback Engine
    const lowerQuery = prompt.toLowerCase();
    const approvedSites = websitesDatabase.filter((w) => w.status === 'approved');
    const scoredSites = approvedSites
      .map((site) => {
        let score = 75;
        const fullText = `${site.name} ${site.description} ${site.category} ${site.tags.join(' ')} ${site.keyFeatures.join(' ')}`.toLowerCase();

        if (fullText.includes(lowerQuery)) score += 15;
        lowerQuery.split(' ').forEach((term) => {
          if (term.length > 2 && fullText.includes(term)) score += 5;
        });

        if (role === 'student' && site.studentRecommended) score += 8;
        if (site.featured) score += 4;

        return {
          websiteId: site.id,
          websiteName: site.name,
          matchScore: Math.min(99, Math.max(82, score)),
          reason: `Matches your interest in ${site.category} with ${site.pricing} access tailored for ${role}s.`,
          keyBenefit: `Top recommendation for ${site.tags.slice(0, 3).join(', ')}.`,
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);

    return res.json({
      summary: `Based on your request "${prompt}", ContextX engine matched the top ${scoredSites.length} verified platforms best suited for a ${role} (${skillLevel}).`,
      recommendations: scoredSites,
      actionableRoadmap: [
        `Start by exploring ${scoredSites[0]?.websiteName || 'the top recommended site'} to build foundational skills.`,
        `Utilize secondary tools like ${scoredSites[1]?.websiteName || 'the next platform'} for hands-on practice.`,
        `Bookmark your top favorites on ContextX and track your progress!`,
      ],
      isAiGenerated: false,
    });
  } catch (error) {
    console.error('Server recommendation route error:', error);
    res.status(500).json({ error: 'Failed to process recommendation request.' });
  }
});

// Setup Vite Development or Production Server
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ContextX server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
