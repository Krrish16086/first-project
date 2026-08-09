export type PricingType = 'Free' | 'Freemium' | 'Paid' | 'Open Source';

export type CategoryId =
  | 'coding'
  | 'ai'
  | 'education'
  | 'research'
  | 'career'
  | 'hackathons'
  | 'startups'
  | 'design'
  | 'productivity'
  | 'science';

export interface Website {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: CategoryId;
  subcategories: string[];
  tags: string[];
  url: string;
  logoUrl: string;
  bgGradient: string;
  rating: number; // e.g. 4.9
  reviewCount: number;
  pricing: PricingType;
  featured: boolean;
  trending: boolean;
  studentRecommended: boolean;
  verified: boolean;
  keyFeatures: string[];
  targetAudience: string[];
  pros: string[];
  cons: string[];
  yearFounded: number;
  submitter?: string;
  status: 'approved' | 'pending' | 'rejected';
  createdAt: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  iconName: string;
  description: string;
  color: string;
  badgeCount?: number;
}

export type UserRole = 'student' | 'developer' | 'researcher' | 'founder' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  favorites: string[];
  submittedWebsiteIds: string[];
}

export interface Review {
  id: string;
  websiteId: string;
  userName: string;
  userAvatar: string;
  userRole: string;
  rating: number;
  comment: string;
  date: string;
}

export interface AIRecommendationRequest {
  prompt: string;
  role?: string;
  goal?: string;
  skillLevel?: string;
}

export interface RecommendedWebsiteMatch {
  websiteId: string;
  websiteName: string;
  matchScore: number; // 0 - 100
  reason: string;
  keyBenefit: string;
}

export interface AIRecommendationResponse {
  recommendations: RecommendedWebsiteMatch[];
  summary: string;
  actionableRoadmap: string[];
  isAiGenerated: boolean;
}

export interface WebsiteSubmissionInput {
  name: string;
  url: string;
  description: string;
  category: CategoryId;
  pricing: PricingType;
  tags: string[];
  submitterName: string;
  submitterEmail: string;
  reasonToFeature: string;
}
