import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useOfflineStore } from '@/store/offlineStore';
import { DashboardState, KPIMetric, Activity, QuickAction, ChartData } from '@/types/dashboard';

// Mock data generator with realistic business metrics
const generateMockData = (): Omit<DashboardState, 'isLoading' | 'error' | 'lastUpdated'> => {
  const metrics: KPIMetric[] = [
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: 'ETB 245,680',
      change: 12.5,
      changeType: 'increase',
      icon: 'TrendingUp',
      color: 'green',
      trend: [65, 78, 82, 95, 88, 92, 100],
      target: 250000,
      unit: 'ETB'
    },
    {
      id: 'orders',
      title: 'Orders Today',
      value: 156,
      change: 8.2,
      changeType: 'increase',
      icon: 'ShoppingCart',
      color: 'blue',
      trend: [45, 52, 48, 61, 55, 67, 72],
      target: 200
    },
    {
      id: 'customers',
      title: 'Active Customers',
      value: 1247,
      change: 5.1,
      changeType: 'increase',
      icon: 'Users',
      color: 'purple',
      trend: [1180, 1195, 1210, 1225, 1235, 1240, 1247],
      target: 1500
    },
    {
      id: 'inventory',
      title: 'Stock Level',
      value: '87%',
      change: -2.3,
      changeType: 'decrease',
      icon: 'Package',
      color: 'orange',
      trend: [92, 90, 89, 88, 87, 86, 87],
      target: 90,
      unit: '%'
    },
    {
      id: 'delivery',
      title: 'Delivery Rate',
      value: '94.2%',
      change: 1.8,
      changeType: 'increase',
      icon: 'Truck',
      color: 'indigo',
      trend: [91, 92, 93, 92, 94, 93, 94.2],
      target: 95,
      unit: '%'
    },
    {
      id: 'satisfaction',
      title: 'Customer Satisfaction',
      value: 4.8,
      change: 0.3,
      changeType: 'increase',
      icon: 'Star',
      color: 'green',
      trend: [4.5, 4.6, 4.7, 4.6, 4.7, 4.8, 4.8],
      target: 5.0,
      unit: '/5'
    }
  ];

  const activities: Activity[] = [
    {
      id: '1',
      type: 'order',
      title: 'New Order Received',
      description: 'Order #HD-2024-001 from Addis Supermarket - ETB 15,240',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      status: 'success',
      user: 'Sales Rep',
      metadata: { orderId: 'HD-2024-001', amount: 15240 }
    },
    {
      id: '2',
      type: 'payment',
      title: 'Payment Received',
      description: 'ETB 28,500 payment from Merkato Mini Market',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      status: 'success',
      user: 'Finance Team',
      metadata: { amount: 28500, customer: 'Merkato Mini Market' }
    },
    {
      id: '3',
      type: 'stock',
      title: 'Low Stock Alert',
      description: 'Holland Fresh Milk 1L running low in Van #003',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      status: 'warning',
      user: 'System',
      metadata: { product: 'Holland Fresh Milk 1L', van: 'Van #003' }
    },
    {
      id: '4',
      type: 'visit',
      title: 'Customer Visit Completed',
      description: 'Successful visit to Bahir Dar Wholesale - New order placed',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      status: 'success',
      user: 'Sales Rep',
      metadata: { customer: 'Bahir Dar Wholesale', outcome: 'order_placed' }
    },
    {
      id: '5',
      type: 'system',
      title: 'Data Sync Completed',
      description: 'All offline data synchronized successfully',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      status: 'info',
      user: 'System',
      metadata: { syncedRecords: 45 }
    }
  ];

  const quickActions: QuickAction[] = [
    {
      id: 'new-order',
      title: 'New Order',
      description: 'Create a new customer order',
      icon: 'ShoppingCart',
      color: 'blue',
      href: '/orders/new'
    },
    {
      id: 'record-payment',
      title: 'Record Payment',
      description: 'Log customer payment',
      icon: 'CreditCard',
      color: 'green',
      href: '/payments/new'
    },
    {
      id: 'check-inventory',
      title: 'Check Inventory',
      description: 'View current stock levels',
      icon: 'Package',
      color: 'orange',
      href: '/inventory/van',
      badge: '3 alerts'
    },
    {
      id: 'visit-customer',
      title: 'Visit Customer',
      description: 'Schedule or log customer visit',
      icon: 'MapPin',
      color: 'purple',
      href: '/customers'
    },
    {
      id: 'generate-report',
      title: 'Generate Report',
      description: 'Create business reports',
      icon: 'BarChart3',
      color: 'indigo',
      href: '/reports'
    },
    {
      id: 'manage-routes',
      title: 'Manage Routes',
      description: 'Plan delivery routes',
      icon: 'Route',
      color: 'red',
      href: '/routes'
    }
  ];

  const chartData: ChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Revenue',
        data: [32000, 35000, 28000, 42000, 38000, 45000, 48000],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      },
      {
        label: 'Orders',
        data: [120, 135, 110, 165, 145, 175, 185],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4
      }
    ]
  };

  return { metrics, activities, quickActions, chartData };
};

export const useDashboard = () => {
  const [state, setState] = useState<DashboardState>({
    isLoading: true,
    error: null,
    lastUpdated: null,
    metrics: [],
    activities: [],
    quickActions: [],
    chartData: { labels: [], datasets: [] }
  });

  const user = useAuthStore((state) => state.user);
  const { isOnline, syncInProgress, getPendingSyncCount } = useOfflineStore();

  // Simulate data fetching with realistic loading time
  const fetchDashboardData = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      const mockData = generateMockData();
      
      setState(prev => ({
        ...prev,
        ...mockData,
        isLoading: false,
        lastUpdated: new Date()
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to load dashboard data'
      }));
    }
  }, []);

  // Auto-refresh data every 5 minutes when online
  useEffect(() => {
    fetchDashboardData();
    
    if (isOnline) {
      const interval = setInterval(fetchDashboardData, 5 * 60 * 1000);
      return () => clearInterval(interval);
    }
  }, [fetchDashboardData, isOnline]);

  // Memoized computed values
  const computedMetrics = useMemo(() => {
    return state.metrics.map(metric => ({
      ...metric,
      formattedValue: typeof metric.value === 'number' 
        ? metric.value.toLocaleString() 
        : metric.value,
      changeFormatted: `${metric.change > 0 ? '+' : ''}${metric.change.toFixed(1)}%`,
      isPositiveChange: metric.change > 0,
      progressPercentage: metric.target 
        ? Math.min((parseFloat(metric.value.toString().replace(/[^\d.]/g, '')) / metric.target) * 100, 100)
        : undefined
    }));
  }, [state.metrics]);

  const recentActivities = useMemo(() => {
    return state.activities
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 10)
      .map(activity => ({
        ...activity,
        timeAgo: getTimeAgo(activity.timestamp),
        formattedTime: activity.timestamp.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }));
  }, [state.activities]);

  const systemStatus = useMemo(() => ({
    isOnline,
    syncInProgress,
    pendingSyncCount: getPendingSyncCount(),
    lastUpdated: state.lastUpdated,
    connectionQuality: isOnline ? 'good' : 'offline'
  }), [isOnline, syncInProgress, getPendingSyncCount, state.lastUpdated]);

  return {
    ...state,
    metrics: computedMetrics,
    activities: recentActivities,
    systemStatus,
    user,
    refetch: fetchDashboardData
  };
};

// Utility function for time formatting
function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
}