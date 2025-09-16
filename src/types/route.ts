export interface SalesRep {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'on_route';
  currentLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  workload: number; // percentage
  totalRoutes: number;
  completedVisits: number;
  pendingVisits: number;
}

export interface RouteCustomer {
  id: string;
  customerId: string;
  customerName: string;
  customerCode: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  plannedVisitTime: string;
  actualVisitTime?: string;
  visitDuration: number; // minutes
  visitStatus: 'pending' | 'in_progress' | 'completed' | 'skipped' | 'cancelled';
  visitNotes?: string;
  orderValue?: number;
  priority: 'low' | 'medium' | 'high';
  sequenceOrder: number;
}

export interface Route {
  id: string;
  routeName: string;
  routeCode: string;
  description?: string;
  assignedSalesRep: SalesRep;
  customers: RouteCustomer[];
  plannedStartTime: string;
  plannedEndTime: string;
  actualStartTime?: string;
  actualEndTime?: string;
  frequency: 'daily' | 'weekly' | 'bi_weekly' | 'monthly';
  status: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  // Controls whether the route is active or not for assignment/visibility
  isActive?: boolean;
  routeDate: string;
  totalDistance: number; // km
  estimatedDuration: number; // minutes
  actualDuration?: number; // minutes
  completionPercentage: number;
  createdAt: string;
  updatedAt: string;
}

export interface RoutePerformance {
  routeId: string;
  routeName: string;
  salesRepName: string;
  plannedVisits: number;
  completedVisits: number;
  onTimeVisits: number;
  delayedVisits: number;
  averageDelay: number; // minutes
  totalDistance: number;
  totalDuration: number;
  efficiency: number; // percentage
  customerSatisfaction?: number; // rating out of 5
}

export interface JourneyTracking {
  id: string;
  routeId: string;
  routeName: string;
  salesRepName: string;
  plannedStart: string;
  actualStart?: string;
  plannedEnd: string;
  actualEnd?: string;
  deviation: number; // minutes (positive for delay, negative for early)
  status: 'on_time' | 'delayed' | 'early' | 'not_started' | 'completed';
  currentLocation?: {
    lat: number;
    lng: number;
    address: string;
    timestamp: string;
  };
  visitProgress: {
    completed: number;
    total: number;
    current?: string; // current customer name
  };
}

export interface RouteAnalytics {
  totalRoutes: number;
  activeRoutes: number;
  completedRoutes: number;
  onTimePercentage: number;
  averageDelay: number;
  totalDistanceCovered: number;
  totalVisitsCompleted: number;
  totalVisitsPlanned: number;
  efficiency: number;
  topPerformingSalesRep: string;
  mostDelayedRoute: string;
}

export interface RouteFilters {
  dateRange: {
    start: string;
    end: string;
  };
  salesRep?: string;
  status?: Route['status'];
  frequency?: Route['frequency'];
  searchQuery?: string;
}

export interface VisitLocation {
  id: string;
  customerId: string;
  customerName: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  visitStatus: RouteCustomer['visitStatus'];
  plannedTime: string;
  actualTime?: string;
  salesRepLocation?: {
    lat: number;
    lng: number;
    timestamp: string;
  };
  distance?: number; // distance from sales rep
}
