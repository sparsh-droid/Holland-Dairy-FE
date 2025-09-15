export interface Competitor {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  website?: string;
  marketShare?: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface CompetitorProduct {
  id: string;
  competitorId: string;
  competitor: Competitor;
  productName: string;
  category: string;
  unitSize: string;
  price: number;
  currency: string;
  availabilityStatus: 'available' | 'out_of_stock' | 'discontinued';
  description?: string;
  lastUpdated: string;
  createdAt: string;
}

export interface PhotoEvidence {
  id: string;
  competitorId: string;
  competitor: Competitor;
  imageUrl: string;
  thumbnailUrl?: string;
  location: string;
  latitude?: number;
  longitude?: number;
  date: string;
  notes?: string;
  tags?: string[];
  uploadedBy: string;
  createdAt: string;
}

export interface PriceComparison {
  ownProductId: string;
  ownProductName: string;
  ownPrice: number;
  competitorProducts: {
    competitorId: string;
    competitorName: string;
    productName: string;
    price: number;
    priceDifference: number;
    percentageDifference: number;
  }[];
}

export interface MarketShareData {
  competitorId: string;
  competitorName: string;
  marketShare: number;
  previousShare?: number;
  shareChange?: number;
  category?: string;
  region?: string;
  period: string;
}

export interface FieldReport {
  id: string;
  competitorId: string;
  competitor: Competitor;
  location: string;
  latitude?: number;
  longitude?: number;
  date: string;
  observedActivity: string;
  notes?: string;
  attachments?: string[];
  reportedBy: string;
  status: 'pending' | 'reviewed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface CompetitorAnalytics {
  topCompetitors: {
    competitorId: string;
    competitorName: string;
    marketShare: number;
    trend: 'up' | 'down' | 'stable';
  }[];
  marketGrowthRate: number;
  lostShare: number;
  gainedShare: number;
  totalMarketSize: number;
}

export interface CompetitorFilters {
  competitor?: string;
  category?: string;
  region?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  status?: string;
  priceRange?: {
    min: number;
    max: number;
  };
}