import { Competitor, CompetitorProduct, PhotoEvidence, FieldReport, MarketShareData, CompetitorAnalytics } from '@/types/competitor';

export const mockCompetitors: Competitor[] = [
  {
    id: 'COMP001',
    name: 'Dairy Fresh Ltd',
    description: 'Leading dairy products manufacturer in Ethiopia',
    logo: '/logos/dairy-fresh.png',
    website: 'https://dairyfresh.et',
    marketShare: 25.5,
    status: 'active',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-16T10:30:00Z',
  },
  {
    id: 'COMP002',
    name: 'Golden Milk Co',
    description: 'Premium milk and cheese producer',
    logo: '/logos/golden-milk.png',
    website: 'https://goldenmilk.com',
    marketShare: 18.2,
    status: 'active',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-16T11:15:00Z',
  },
  {
    id: 'COMP003',
    name: 'Alpine Dairy',
    description: 'Organic dairy products specialist',
    logo: '/logos/alpine-dairy.png',
    website: 'https://alpinedairy.et',
    marketShare: 12.8,
    status: 'active',
    createdAt: '2024-01-05T07:30:00Z',
    updatedAt: '2024-01-16T09:45:00Z',
  },
  {
    id: 'COMP004',
    name: 'Valley Farms',
    description: 'Traditional dairy cooperative',
    logo: '/logos/valley-farms.png',
    website: 'https://valleyfarms.et',
    marketShare: 8.9,
    status: 'active',
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-16T08:20:00Z',
  },
  {
    id: 'COMP005',
    name: 'Pure Dairy',
    description: 'Local dairy brand',
    logo: '/logos/pure-dairy.png',
    marketShare: 6.3,
    status: 'inactive',
    createdAt: '2024-01-08T11:00:00Z',
    updatedAt: '2024-01-16T12:00:00Z',
  },
];

export const mockCompetitorProducts: CompetitorProduct[] = [
  {
    id: 'CP001',
    competitorId: 'COMP001',
    competitor: mockCompetitors[0],
    productName: 'Fresh Whole Milk',
    category: 'Milk',
    unitSize: '1L',
    price: 45.00,
    currency: 'ETB',
    availabilityStatus: 'available',
    description: 'Premium whole milk in tetra pack',
    lastUpdated: '2024-01-16T10:30:00Z',
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: 'CP002',
    competitorId: 'COMP001',
    competitor: mockCompetitors[0],
    productName: 'Greek Yogurt',
    category: 'Yogurt',
    unitSize: '500g',
    price: 85.00,
    currency: 'ETB',
    availabilityStatus: 'available',
    description: 'Thick Greek-style yogurt',
    lastUpdated: '2024-01-16T09:15:00Z',
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: 'CP003',
    competitorId: 'COMP002',
    competitor: mockCompetitors[1],
    productName: 'Golden Milk 1L',
    category: 'Milk',
    unitSize: '1L',
    price: 48.00,
    currency: 'ETB',
    availabilityStatus: 'available',
    description: 'Premium pasteurized milk',
    lastUpdated: '2024-01-16T11:00:00Z',
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: 'CP004',
    competitorId: 'COMP002',
    competitor: mockCompetitors[1],
    productName: 'Cheddar Cheese',
    category: 'Cheese',
    unitSize: '200g',
    price: 120.00,
    currency: 'ETB',
    availabilityStatus: 'out_of_stock',
    description: 'Aged cheddar cheese block',
    lastUpdated: '2024-01-16T08:45:00Z',
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: 'CP005',
    competitorId: 'COMP003',
    competitor: mockCompetitors[2],
    productName: 'Organic Milk',
    category: 'Milk',
    unitSize: '1L',
    price: 55.00,
    currency: 'ETB',
    availabilityStatus: 'available',
    description: 'Certified organic whole milk',
    lastUpdated: '2024-01-16T10:15:00Z',
    createdAt: '2024-01-05T07:30:00Z',
  },
  {
    id: 'CP006',
    competitorId: 'COMP003',
    competitor: mockCompetitors[2],
    productName: 'Organic Butter',
    category: 'Butter',
    unitSize: '250g',
    price: 95.00,
    currency: 'ETB',
    availabilityStatus: 'available',
    description: 'Organic unsalted butter',
    lastUpdated: '2024-01-16T09:30:00Z',
    createdAt: '2024-01-05T07:30:00Z',
  },
  {
    id: 'CP007',
    competitorId: 'COMP004',
    competitor: mockCompetitors[3],
    productName: 'Farm Fresh Milk',
    category: 'Milk',
    unitSize: '1L',
    price: 42.00,
    currency: 'ETB',
    availabilityStatus: 'available',
    description: 'Traditional farm milk',
    lastUpdated: '2024-01-16T08:00:00Z',
    createdAt: '2024-01-12T10:00:00Z',
  },
];

export const mockPhotoEvidence: PhotoEvidence[] = [
  {
    id: 'PE001',
    competitorId: 'COMP001',
    competitor: mockCompetitors[0],
    imageUrl: '/evidence/dairy-fresh-display.jpg',
    thumbnailUrl: '/evidence/thumbs/dairy-fresh-display.jpg',
    location: 'Merkato Supermarket, Addis Ababa',
    latitude: 9.0192,
    longitude: 38.7525,
    date: '2024-01-16T14:30:00Z',
    notes: 'Large promotional display at store entrance with 20% discount banner',
    tags: ['promotion', 'display', 'discount'],
    uploadedBy: 'John Doe',
    createdAt: '2024-01-16T15:00:00Z',
  },
  {
    id: 'PE002',
    competitorId: 'COMP002',
    competitor: mockCompetitors[1],
    imageUrl: '/evidence/golden-milk-shelf.jpg',
    thumbnailUrl: '/evidence/thumbs/golden-milk-shelf.jpg',
    location: 'Shola Market, Addis Ababa',
    latitude: 9.0084,
    longitude: 38.7575,
    date: '2024-01-16T11:15:00Z',
    notes: 'Premium shelf placement at eye level, well-stocked inventory',
    tags: ['shelf-placement', 'inventory'],
    uploadedBy: 'Jane Smith',
    createdAt: '2024-01-16T11:45:00Z',
  },
  {
    id: 'PE003',
    competitorId: 'COMP003',
    competitor: mockCompetitors[2],
    imageUrl: '/evidence/alpine-organic-section.jpg',
    thumbnailUrl: '/evidence/thumbs/alpine-organic-section.jpg',
    location: 'Bole Supermarket, Addis Ababa',
    latitude: 8.9806,
    longitude: 38.7578,
    date: '2024-01-15T16:45:00Z',
    notes: 'Dedicated organic section with premium pricing and eco-friendly packaging',
    tags: ['organic', 'premium', 'packaging'],
    uploadedBy: 'Mike Johnson',
    createdAt: '2024-01-15T17:15:00Z',
  },
];

export const mockFieldReports: FieldReport[] = [
  {
    id: 'FR001',
    competitorId: 'COMP001',
    competitor: mockCompetitors[0],
    location: 'Piazza District, Addis Ababa',
    latitude: 9.0348,
    longitude: 38.7397,
    date: '2024-01-16T09:00:00Z',
    observedActivity: 'New product launch event with free samples and promotional materials',
    notes: 'Large crowd gathered, positive customer response. Launched new flavored milk variants.',
    attachments: ['/reports/dairy-fresh-launch-flyer.pdf'],
    reportedBy: 'Sales Rep A',
    status: 'reviewed',
    createdAt: '2024-01-16T10:30:00Z',
    updatedAt: '2024-01-16T12:00:00Z',
  },
  {
    id: 'FR002',
    competitorId: 'COMP002',
    competitor: mockCompetitors[1],
    location: 'Bole Road, Addis Ababa',
    latitude: 8.9806,
    longitude: 38.7578,
    date: '2024-01-15T14:30:00Z',
    observedActivity: 'Price reduction campaign on premium cheese products',
    notes: 'Temporary 15% price cut on all cheese varieties. Increased foot traffic observed.',
    reportedBy: 'Sales Rep B',
    status: 'pending',
    createdAt: '2024-01-15T15:00:00Z',
    updatedAt: '2024-01-15T15:00:00Z',
  },
  {
    id: 'FR003',
    competitorId: 'COMP003',
    competitor: mockCompetitors[2],
    location: 'Kazanchis Area, Addis Ababa',
    latitude: 9.0192,
    longitude: 38.7613,
    date: '2024-01-14T11:00:00Z',
    observedActivity: 'Partnership announcement with local coffee shops',
    notes: 'Alpine Dairy partnering with 5 major coffee chains to supply organic milk exclusively.',
    attachments: ['/reports/alpine-partnership-announcement.pdf'],
    reportedBy: 'Sales Rep C',
    status: 'reviewed',
    createdAt: '2024-01-14T12:00:00Z',
    updatedAt: '2024-01-16T08:30:00Z',
  },
];

export const mockMarketShareData: MarketShareData[] = [
  {
    competitorId: 'COMP001',
    competitorName: 'Dairy Fresh Ltd',
    marketShare: 25.5,
    previousShare: 24.8,
    shareChange: 0.7,
    category: 'All Products',
    region: 'Addis Ababa',
    period: '2024-Q1',
  },
  {
    competitorId: 'COMP002',
    competitorName: 'Golden Milk Co',
    marketShare: 18.2,
    previousShare: 19.1,
    shareChange: -0.9,
    category: 'All Products',
    region: 'Addis Ababa',
    period: '2024-Q1',
  },
  {
    competitorId: 'COMP003',
    competitorName: 'Alpine Dairy',
    marketShare: 12.8,
    previousShare: 11.9,
    shareChange: 0.9,
    category: 'All Products',
    region: 'Addis Ababa',
    period: '2024-Q1',
  },
  {
    competitorId: 'COMP004',
    competitorName: 'Valley Farms',
    marketShare: 8.9,
    previousShare: 9.2,
    shareChange: -0.3,
    category: 'All Products',
    region: 'Addis Ababa',
    period: '2024-Q1',
  },
  {
    competitorId: 'HOLLAND',
    competitorName: 'Holland Dairy (Us)',
    marketShare: 28.3,
    previousShare: 27.8,
    shareChange: 0.5,
    category: 'All Products',
    region: 'Addis Ababa',
    period: '2024-Q1',
  },
];

export const mockCompetitorAnalytics: CompetitorAnalytics = {
  topCompetitors: [
    {
      competitorId: 'HOLLAND',
      competitorName: 'Holland Dairy (Us)',
      marketShare: 28.3,
      trend: 'up',
    },
    {
      competitorId: 'COMP001',
      competitorName: 'Dairy Fresh Ltd',
      marketShare: 25.5,
      trend: 'up',
    },
    {
      competitorId: 'COMP002',
      competitorName: 'Golden Milk Co',
      marketShare: 18.2,
      trend: 'down',
    },
  ],
  marketGrowthRate: 5.2,
  lostShare: 1.2,
  gainedShare: 1.7,
  totalMarketSize: 2500000, // ETB
};

// API Functions
export const getCompetitors = (): Promise<Competitor[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCompetitors), 500);
  });
};

export const getCompetitorProducts = (filters?: any): Promise<CompetitorProduct[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = mockCompetitorProducts;
      if (filters?.competitor) {
        filtered = filtered.filter(p => p.competitor.name.toLowerCase().includes(filters.competitor.toLowerCase()));
      }
      if (filters?.category) {
        filtered = filtered.filter(p => p.category.toLowerCase().includes(filters.category.toLowerCase()));
      }
      resolve(filtered);
    }, 400);
  });
};

export const getPhotoEvidence = (filters?: any): Promise<PhotoEvidence[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = mockPhotoEvidence;
      if (filters?.competitor) {
        filtered = filtered.filter(p => p.competitor.name.toLowerCase().includes(filters.competitor.toLowerCase()));
      }
      resolve(filtered);
    }, 300);
  });
};

export const getFieldReports = (filters?: any): Promise<FieldReport[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = mockFieldReports;
      if (filters?.competitor) {
        filtered = filtered.filter(r => r.competitor.name.toLowerCase().includes(filters.competitor.toLowerCase()));
      }
      if (filters?.status) {
        filtered = filtered.filter(r => r.status === filters.status);
      }
      resolve(filtered);
    }, 400);
  });
};

export const getMarketShareData = (filters?: any): Promise<MarketShareData[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockMarketShareData), 300);
  });
};

export const getCompetitorAnalytics = (): Promise<CompetitorAnalytics> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCompetitorAnalytics), 400);
  });
};

export const createCompetitorEntry = (entryData: any): Promise<any> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real app, this would save to backend
      console.log('Creating competitor entry:', entryData);
      resolve({ id: Date.now().toString(), ...entryData });
    }, 500);
  });
};