export interface KPIMetric {
  id: string;
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'purple' | 'red' | 'indigo';
  trend: number[];
  target?: number;
  unit?: string;
}

export interface Activity {
  id: string;
  type: 'order' | 'payment' | 'stock' | 'visit' | 'system';
  title: string;
  description: string;
  timestamp: Date;
  status: 'success' | 'warning' | 'error' | 'info';
  user?: string;
  metadata?: Record<string, any>;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'purple' | 'red' | 'indigo';
  href: string;
  badge?: string;
  disabled?: boolean;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    tension?: number;
  }[];
}

export interface DashboardState {
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  metrics: KPIMetric[];
  activities: Activity[];
  quickActions: QuickAction[];
  chartData: ChartData;
}