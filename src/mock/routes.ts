import { Route, SalesRep, RouteCustomer, JourneyTracking, RoutePerformance, RouteAnalytics, VisitLocation } from '@/types/route';

// Mock Sales Representatives
export const mockSalesReps: SalesRep[] = [
  {
    id: 'sr001',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@hollanddairy.com',
    phone: '+251911234567',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    status: 'on_route',
    currentLocation: {
      lat: 9.0320,
      lng: 38.7469,
      address: 'Bole, Addis Ababa'
    },
    workload: 85,
    totalRoutes: 12,
    completedVisits: 45,
    pendingVisits: 8
  },
  {
    id: 'sr002',
    name: 'Fatima Mohammed',
    email: 'fatima.mohammed@hollanddairy.com',
    phone: '+251911234568',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    status: 'active',
    currentLocation: {
      lat: 9.0054,
      lng: 38.7636,
      address: 'Kirkos, Addis Ababa'
    },
    workload: 72,
    totalRoutes: 10,
    completedVisits: 38,
    pendingVisits: 12
  },
  {
    id: 'sr003',
    name: 'Dawit Tekle',
    email: 'dawit.tekle@hollanddairy.com',
    phone: '+251911234569',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    status: 'active',
    currentLocation: {
      lat: 9.0084,
      lng: 38.7575,
      address: 'Lideta, Addis Ababa'
    },
    workload: 68,
    totalRoutes: 8,
    completedVisits: 32,
    pendingVisits: 6
  },
  {
    id: 'sr004',
    name: 'Sara Alemayehu',
    email: 'sara.alemayehu@hollanddairy.com',
    phone: '+251911234570',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    status: 'inactive',
    workload: 0,
    totalRoutes: 0,
    completedVisits: 0,
    pendingVisits: 0
  }
];

// Mock Route Customers
const mockRouteCustomers: RouteCustomer[] = [
  {
    id: 'rc001',
    customerId: 'CUST001',
    customerName: 'Addis Supermarket',
    customerCode: 'CUST001',
    address: 'Bole Road, Addis Ababa',
    location: { lat: 9.0320, lng: 38.7469 },
    plannedVisitTime: '09:00',
    actualVisitTime: '09:15',
    visitDuration: 30,
    visitStatus: 'completed',
    visitNotes: 'Order placed for 500 units',
    orderValue: 25000,
    priority: 'high',
    sequenceOrder: 1
  },
  {
    id: 'rc002',
    customerId: 'CUST002',
    customerName: 'Merkato Mini Market',
    customerCode: 'CUST002',
    address: 'Merkato, Addis Ababa',
    location: { lat: 9.0054, lng: 38.7636 },
    plannedVisitTime: '10:30',
    actualVisitTime: '10:45',
    visitDuration: 25,
    visitStatus: 'completed',
    visitNotes: 'Discussed new product line',
    orderValue: 18000,
    priority: 'medium',
    sequenceOrder: 2
  },
  {
    id: 'rc003',
    customerId: 'CUST003',
    customerName: 'Bahir Dar Wholesale',
    customerCode: 'CUST003',
    address: 'Kazanchis, Addis Ababa',
    location: { lat: 9.0084, lng: 38.7575 },
    plannedVisitTime: '12:00',
    visitDuration: 45,
    visitStatus: 'in_progress',
    priority: 'high',
    sequenceOrder: 3
  },
  {
    id: 'rc004',
    customerId: 'CUST004',
    customerName: 'City Mall Store',
    customerCode: 'CUST004',
    address: 'Piazza, Addis Ababa',
    location: { lat: 9.0370, lng: 38.7578 },
    plannedVisitTime: '14:00',
    visitDuration: 20,
    visitStatus: 'pending',
    priority: 'medium',
    sequenceOrder: 4
  },
  {
    id: 'rc005',
    customerId: 'CUST005',
    customerName: 'Fresh Foods Market',
    customerCode: 'CUST005',
    address: 'CMC, Addis Ababa',
    location: { lat: 9.0150, lng: 38.7500 },
    plannedVisitTime: '15:30',
    visitDuration: 35,
    visitStatus: 'pending',
    priority: 'low',
    sequenceOrder: 5
  }
];

// Mock Routes
export const mockRoutes: Route[] = [
  {
    id: 'route001',
    routeName: 'Central Addis Route',
    routeCode: 'CAR-001',
    description: 'Main commercial district coverage',
    assignedSalesRep: mockSalesReps[0],
    customers: mockRouteCustomers.slice(0, 3),
    plannedStartTime: '08:30',
    plannedEndTime: '17:00',
    actualStartTime: '08:45',
    actualEndTime: '16:30',
    frequency: 'daily',
    status: 'in_progress',
    isActive: true,
    routeDate: '2024-01-16',
    totalDistance: 25.5,
    estimatedDuration: 480,
    actualDuration: 465,
    completionPercentage: 75,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-16T12:30:00Z'
  },
  {
    id: 'route002',
    routeName: 'Northern District Route',
    routeCode: 'NDR-002',
    description: 'Residential and small business coverage',
    assignedSalesRep: mockSalesReps[1],
    customers: mockRouteCustomers.slice(2, 5),
    plannedStartTime: '09:00',
    plannedEndTime: '16:30',
    actualStartTime: '09:10',
    frequency: 'weekly',
    status: 'in_progress',
    isActive: true,
    routeDate: '2024-01-16',
    totalDistance: 18.2,
    estimatedDuration: 420,
    completionPercentage: 40,
    createdAt: '2024-01-15T11:00:00Z',
    updatedAt: '2024-01-16T11:45:00Z'
  },
  {
    id: 'route003',
    routeName: 'Industrial Zone Route',
    routeCode: 'IZR-003',
    description: 'Manufacturing and warehouse district',
    assignedSalesRep: mockSalesReps[2],
    customers: mockRouteCustomers.slice(1, 4),
    plannedStartTime: '08:00',
    plannedEndTime: '15:00',
    actualStartTime: '08:00',
    actualEndTime: '14:45',
    frequency: 'bi_weekly',
    status: 'completed',
    isActive: false,
    routeDate: '2024-01-15',
    totalDistance: 32.1,
    estimatedDuration: 390,
    actualDuration: 375,
    completionPercentage: 100,
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-15T14:45:00Z'
  },
  {
    id: 'route004',
    routeName: 'Eastern Suburbs Route',
    routeCode: 'ESR-004',
    description: 'Suburban retail outlets',
    assignedSalesRep: mockSalesReps[0],
    customers: mockRouteCustomers.slice(0, 2),
    plannedStartTime: '10:00',
    plannedEndTime: '18:00',
    frequency: 'weekly',
    status: 'scheduled',
    isActive: true,
    routeDate: '2024-01-17',
    totalDistance: 28.7,
    estimatedDuration: 450,
    completionPercentage: 0,
    createdAt: '2024-01-16T08:00:00Z',
    updatedAt: '2024-01-16T08:00:00Z'
  }
];

// Mock Journey Tracking
export const mockJourneyTracking: JourneyTracking[] = [
  {
    id: 'jt001',
    routeId: 'route001',
    routeName: 'Central Addis Route',
    salesRepName: 'Ahmed Hassan',
    plannedStart: '08:30',
    actualStart: '08:45',
    plannedEnd: '17:00',
    deviation: 15,
    status: 'delayed',
    currentLocation: {
      lat: 9.0320,
      lng: 38.7469,
      address: 'Bole Road, Addis Ababa',
      timestamp: '2024-01-16T12:30:00Z'
    },
    visitProgress: {
      completed: 2,
      total: 3,
      current: 'Bahir Dar Wholesale'
    }
  },
  {
    id: 'jt002',
    routeId: 'route002',
    routeName: 'Northern District Route',
    salesRepName: 'Fatima Mohammed',
    plannedStart: '09:00',
    actualStart: '09:10',
    plannedEnd: '16:30',
    deviation: 10,
    status: 'delayed',
    currentLocation: {
      lat: 9.0084,
      lng: 38.7575,
      address: 'Kazanchis, Addis Ababa',
      timestamp: '2024-01-16T11:45:00Z'
    },
    visitProgress: {
      completed: 1,
      total: 3,
      current: 'City Mall Store'
    }
  },
  {
    id: 'jt003',
    routeId: 'route003',
    routeName: 'Industrial Zone Route',
    salesRepName: 'Dawit Tekle',
    plannedStart: '08:00',
    actualStart: '08:00',
    plannedEnd: '15:00',
    actualEnd: '14:45',
    deviation: -15,
    status: 'completed',
    visitProgress: {
      completed: 3,
      total: 3
    }
  }
];

// Mock Route Performance
export const mockRoutePerformance: RoutePerformance[] = [
  {
    routeId: 'route001',
    routeName: 'Central Addis Route',
    salesRepName: 'Ahmed Hassan',
    plannedVisits: 3,
    completedVisits: 2,
    onTimeVisits: 1,
    delayedVisits: 1,
    averageDelay: 12.5,
    totalDistance: 25.5,
    totalDuration: 465,
    efficiency: 85,
    customerSatisfaction: 4.2
  },
  {
    routeId: 'route002',
    routeName: 'Northern District Route',
    salesRepName: 'Fatima Mohammed',
    plannedVisits: 3,
    completedVisits: 1,
    onTimeVisits: 0,
    delayedVisits: 1,
    averageDelay: 15,
    totalDistance: 18.2,
    totalDuration: 180,
    efficiency: 65,
    customerSatisfaction: 3.8
  },
  {
    routeId: 'route003',
    routeName: 'Industrial Zone Route',
    salesRepName: 'Dawit Tekle',
    plannedVisits: 3,
    completedVisits: 3,
    onTimeVisits: 3,
    delayedVisits: 0,
    averageDelay: 0,
    totalDistance: 32.1,
    totalDuration: 375,
    efficiency: 95,
    customerSatisfaction: 4.7
  }
];

// Mock Route Analytics
export const mockRouteAnalytics: RouteAnalytics = {
  totalRoutes: 0,
  activeRoutes: 0,
  completedRoutes: 0,
  onTimePercentage: 0,
  averageDelay: 0,
  totalDistanceCovered: 0,
  totalVisitsCompleted: 0,
  totalVisitsPlanned: 0,
  efficiency: 0,
  topPerformingSalesRep: '',
  mostDelayedRoute: ''
};

// Mock Visit Locations for Map
export const mockVisitLocations: VisitLocation[] = [
  {
    id: 'vl001',
    customerId: 'CUST001',
    customerName: 'Addis Supermarket',
    address: 'Bole Road, Addis Ababa',
    location: { lat: 9.0320, lng: 38.7469 },
    visitStatus: 'completed',
    plannedTime: '09:00',
    actualTime: '09:15',
    salesRepLocation: {
      lat: 9.0325,
      lng: 38.7470,
      timestamp: '2024-01-16T09:15:00Z'
    },
    distance: 0.05
  },
  {
    id: 'vl002',
    customerId: 'CUST002',
    customerName: 'Merkato Mini Market',
    address: 'Merkato, Addis Ababa',
    location: { lat: 9.0054, lng: 38.7636 },
    visitStatus: 'completed',
    plannedTime: '10:30',
    actualTime: '10:45',
    salesRepLocation: {
      lat: 9.0058,
      lng: 38.7640,
      timestamp: '2024-01-16T10:45:00Z'
    },
    distance: 0.08
  },
  {
    id: 'vl003',
    customerId: 'CUST003',
    customerName: 'Bahir Dar Wholesale',
    address: 'Kazanchis, Addis Ababa',
    location: { lat: 9.0084, lng: 38.7575 },
    visitStatus: 'in_progress',
    plannedTime: '12:00',
    salesRepLocation: {
      lat: 9.0084,
      lng: 38.7575,
      timestamp: '2024-01-16T12:30:00Z'
    },
    distance: 0.0
  },
  {
    id: 'vl004',
    customerId: 'CUST004',
    customerName: 'City Mall Store',
    address: 'Piazza, Addis Ababa',
    location: { lat: 9.0370, lng: 38.7578 },
    visitStatus: 'pending',
    plannedTime: '14:00',
    salesRepLocation: {
      lat: 9.0084,
      lng: 38.7575,
      timestamp: '2024-01-16T12:30:00Z'
    },
    distance: 3.2
  },
  {
    id: 'vl005',
    customerId: 'CUST005',
    customerName: 'Fresh Foods Market',
    address: 'CMC, Addis Ababa',
    location: { lat: 9.0150, lng: 38.7500 },
    visitStatus: 'pending',
    plannedTime: '15:30',
    salesRepLocation: {
      lat: 9.0084,
      lng: 38.7575,
      timestamp: '2024-01-16T12:30:00Z'
    },
    distance: 1.8
  }
];

// API Functions
export const getRoutes = async (): Promise<Route[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockRoutes;
};

export const getSalesReps = async (): Promise<SalesRep[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockSalesReps;
};

export const getJourneyTracking = async (): Promise<JourneyTracking[]> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockJourneyTracking;
};

export const getRoutePerformance = async (): Promise<RoutePerformance[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return mockRoutePerformance;
};

export const getRouteAnalytics = async (): Promise<RouteAnalytics> => {
  await new Promise(resolve => setTimeout(resolve, 350));
  const totalRoutes = mockRoutes.length;
  const lifecycle = (r: Route): 'scheduled' | 'active' | 'inactive' =>
    (r.status === 'scheduled' || r.status === 'in_progress') ? 'scheduled' : (r.isActive ? 'active' : 'inactive');
  const activeRoutes = mockRoutes.filter(r => lifecycle(r) === 'active').length;
  const completedRoutes = mockRoutes.filter(r => r.status === 'completed').length;

  const totalDistanceCovered = mockRoutes.reduce((sum, r) => sum + (r.totalDistance || 0), 0);
  const totalVisitsPlanned = mockRoutes.reduce((sum, r) => sum + (r.customers?.length || 0), 0);
  const totalVisitsCompleted = mockRoutes.reduce((sum, r) => sum + (r.customers?.filter(c => c.visitStatus === 'completed').length || 0), 0);

  const totalJT = mockJourneyTracking.length;
  const onTimeCount = mockJourneyTracking.filter(j => j.status === 'on_time' || j.status === 'completed' || j.status === 'early').length;
  const onTimePercentage = totalJT > 0 ? Math.round((onTimeCount / totalJT) * 100) : 0;

  const delays = mockJourneyTracking.map(j => Math.max(0, j.deviation)).filter(n => typeof n === 'number');
  const averageDelay = delays.length > 0 ? Math.round((delays.reduce((a, b) => a + b, 0) / delays.length) * 10) / 10 : 0;

  const efficiency = totalRoutes > 0
    ? Math.round((mockRoutes.reduce((sum, r) => sum + (r.completionPercentage || 0), 0) / totalRoutes))
    : 0;

  const topPerformingSalesRep = [...mockSalesReps].sort((a, b) => (b.completedVisits || 0) - (a.completedVisits || 0))[0]?.name || '';
  const mostDelayedRouteEntry = [...mockJourneyTracking].sort((a, b) => (b.deviation || 0) - (a.deviation || 0))[0];
  const mostDelayedRoute = mostDelayedRouteEntry?.routeName || '';

  return {
    totalRoutes,
    activeRoutes,
    completedRoutes,
    onTimePercentage,
    averageDelay,
    totalDistanceCovered: Math.round(totalDistanceCovered * 10) / 10,
    totalVisitsCompleted,
    totalVisitsPlanned,
    efficiency,
    topPerformingSalesRep,
    mostDelayedRoute
  };
};

export const getVisitLocations = async (routeId?: string): Promise<VisitLocation[]> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return routeId 
    ? mockVisitLocations.filter(location => 
        mockRoutes.find(route => route.id === routeId)?.customers
          .some(customer => customer.customerId === location.customerId)
      )
    : mockVisitLocations;
};

export const createRoute = async (routeData: Partial<Route>): Promise<Route> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  const newRoute: Route = {
    id: `route${Date.now()}`,
    routeName: routeData.routeName || '',
    routeCode: routeData.routeCode || '',
    description: routeData.description,
    assignedSalesRep: routeData.assignedSalesRep || mockSalesReps[0],
    customers: routeData.customers || [],
    plannedStartTime: routeData.plannedStartTime || '09:00',
    plannedEndTime: routeData.plannedEndTime || '17:00',
    frequency: routeData.frequency || 'daily',
    status: 'draft',
    isActive: routeData.isActive ?? true,
    routeDate: routeData.routeDate || new Date().toISOString().split('T')[0],
    totalDistance: routeData.totalDistance || 0,
    estimatedDuration: routeData.estimatedDuration || 480,
    completionPercentage: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  // Persist into mock list so it appears in UI
  mockRoutes.unshift(newRoute);
  return newRoute;
};

export const updateRoute = async (routeId: string, routeData: Partial<Route>): Promise<Route> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  const index = mockRoutes.findIndex(route => route.id === routeId);
  if (index === -1) {
    throw new Error('Route not found');
  }
  const updated: Route = {
    ...mockRoutes[index],
    ...routeData,
    updatedAt: new Date().toISOString()
  };
  mockRoutes[index] = updated;
  return updated;
};

// Removed legacy approval helpers

// Toggle active/inactive state
export const setRouteActive = async (routeId: string, isActive: boolean) => {
  return updateRoute(routeId, { isActive });
};

// Schedule/Unschedule helpers (map to existing status field)
export const scheduleRoute = async (routeId: string) => {
  return updateRoute(routeId, { status: 'scheduled' });
};

export const unscheduleRoute = async (routeId: string) => {
  // Move route back to a non-scheduled editable state
  return updateRoute(routeId, { status: 'draft' });
};

export const startRoute = async (routeId: string) => {
  return updateRoute(routeId, { status: 'in_progress', actualStartTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
};

export const completeRoute = async (routeId: string) => {
  return updateRoute(routeId, { status: 'completed', completionPercentage: 100, actualEndTime: new Date().toISOString() });
};

export const cancelRoute = async (routeId: string) => {
  return updateRoute(routeId, { status: 'cancelled' });
};

// Removed legacy approval helpers

export const deleteRoute = async (routeId: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = mockRoutes.findIndex(route => route.id === routeId);
  if (index === -1) {
    throw new Error('Route not found');
  }
  mockRoutes.splice(index, 1);
};
