import React, { Suspense, lazy } from 'react';
import { useDashboard } from '@/hooks/useDashboard';
import { KPICard } from './KPICard';
import { ActivityFeed } from './ActivityFeed';
import { QuickActions } from './QuickActions';
import { Chart } from './Chart';
import { 
  RefreshCw, 
  Wifi, 
  WifiOff, 
  Clock, 
  AlertCircle,
  CheckCircle,
  Loader2,
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Lazy load components for better performance
const LazyChart = lazy(() => import('./Chart'));

interface DashboardProps {
  className?: string;
}

const LoadingSkeleton: React.FC = () => (
  <div className="animate-pulse">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-gray-200 rounded-xl h-32"></div>
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <div className="bg-gray-200 rounded-xl h-96"></div>
      <div className="bg-gray-200 rounded-xl h-96"></div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-gray-200 rounded-xl h-64"></div>
      <div className="bg-gray-200 rounded-xl h-64"></div>
    </div>
  </div>
);

const ErrorState: React.FC<{ error: string; onRetry: () => void }> = ({ error, onRetry }) => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center">
      <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Failed to load dashboard
      </h3>
      <p className="text-gray-600 mb-4 max-w-md">
        {error}
      </p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  </div>
);

const SystemStatusBar: React.FC<{
  systemStatus: {
    isOnline: boolean;
    syncInProgress: boolean;
    pendingSyncCount: number;
    lastUpdated: Date | null;
    connectionQuality: string;
  };
  onRefresh: () => void;
}> = ({ systemStatus, onRefresh }) => {
  const { isOnline, syncInProgress, pendingSyncCount, lastUpdated, connectionQuality } = systemStatus;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-2 mb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Connection Status */}
          <div className="flex items-center gap-1">
            {isOnline ? (
              <Wifi className="w-3 h-3 text-green-600" />
            ) : (
              <WifiOff className="w-3 h-3 text-red-600" />
            )}
            <span className={cn(
              'text-xs font-medium',
              isOnline ? 'text-green-700' : 'text-red-700'
            )}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          {/* Sync Status */}
          {syncInProgress && (
            <div className="flex items-center gap-1">
              <Loader2 className="w-3 h-3 text-blue-600 animate-spin" />
              <span className="text-xs text-blue-700">Syncing...</span>
            </div>
          )}

          {pendingSyncCount > 0 && !syncInProgress && (
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-orange-600" />
              <span className="text-xs text-orange-700">
                {pendingSyncCount} pending
              </span>
            </div>
          )}

          {!syncInProgress && pendingSyncCount === 0 && isOnline && (
            <div className="flex items-center gap-1">
              <CheckCircle className="w-3 h-3 text-green-600" />
              <span className="text-xs text-green-700">All synced</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {lastUpdated && (
            <span className="text-xs text-gray-600">
              {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={onRefresh}
            className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
            disabled={syncInProgress}
          >
            <RefreshCw className={cn('w-3 h-3', syncInProgress && 'animate-spin')} />
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({ className }) => {
  const {
    isLoading,
    error,
    metrics,
    activities,
    quickActions,
    chartData,
    systemStatus,
    user,
    refetch
  } = useDashboard();

  if (error) {
    return (
      <div className={cn('p-6', className)}>
        <ErrorState error={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className={cn('hd-page-bg', className)}>
      <div className="hd-container">
        {/* Unified Welcome Header */}
        <div className="hd-page-header">
          <div className="hd-page-header-content">
            <div className="hd-page-header-info">
              <div className="hd-page-header-icon">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="hd-page-title">
                  Welcome back, {user?.name || 'User'}!
                </h1>
                <p className="hd-page-subtitle">
                  Here's what's happening with your business today.
                </p>
              </div>
            </div>
            <div className="hd-flex hd-items-center hd-gap-2 hd-body-small hd-text-secondary">
              <Clock className="w-4 h-4" />
              <span>{new Date().toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
              })}</span>
            </div>
          </div>
        </div>

        {/* Enhanced System Status */}
        <div className="hd-unified-card hd-m-4">
          <div className="hd-unified-card-content">
            <SystemStatusBar systemStatus={systemStatus} onRefresh={refetch} />
          </div>
        </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <>
          {/* Unified KPI Metrics Grid */}
          <section aria-labelledby="kpi-section" className="hd-m-8">
            <h2 id="kpi-section" className="hd-heading-4 hd-m-6">
              Key Performance Indicators
            </h2>
            <div className="hd-unified-kpi-grid">
              {metrics.map((metric) => (
                <KPICard
                  key={metric.id}
                  metric={metric}
                  showTrend={true}
                  showProgress={true}
                />
              ))}
            </div>
          </section>

          {/* Unified Charts Section */}
          <section aria-labelledby="charts-section" className="hd-m-8">
            <h2 id="charts-section" className="hd-heading-4 hd-m-6">
              Performance Overview
            </h2>
            <div className="hd-grid hd-grid-cols-1 lg:hd-grid-cols-2 hd-gap-6">
              <Suspense fallback={
                <div className="hd-bg-secondary hd-rounded-xl h-96 animate-pulse" />
              }>
                <LazyChart
                  data={chartData}
                  type="line"
                  title="Revenue & Orders Trend"
                  subtitle="Weekly performance comparison"
                  height={350}
                />
              </Suspense>
              
              <div className="hd-unified-card">
                <div className="hd-unified-card-header">
                  <h3 className="hd-unified-card-title">Quick Stats</h3>
                </div>
                <div className="hd-unified-card-content hd-gap-4">
                  <div className="hd-unified-kpi-card revenue">
                    <div className="hd-unified-kpi-content">
                      <div className="hd-unified-kpi-icon">
                        <DollarSign className="w-6 h-6" />
                      </div>
                      <div className="hd-unified-kpi-info">
                        <h4 className="hd-unified-kpi-label">Today's Revenue</h4>
                        <p className="hd-unified-kpi-value">ETB 48,240</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="hd-unified-kpi-card completed">
                    <div className="hd-unified-kpi-content">
                      <div className="hd-unified-kpi-icon">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      <div className="hd-unified-kpi-info">
                        <h4 className="hd-unified-kpi-label">Orders Completed</h4>
                        <p className="hd-unified-kpi-value">142</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="hd-unified-kpi-card customers">
                    <div className="hd-unified-kpi-content">
                      <div className="hd-unified-kpi-icon">
                        <Users className="w-6 h-6" />
                      </div>
                      <div className="hd-unified-kpi-info">
                        <h4 className="hd-unified-kpi-label">Active Customers</h4>
                        <p className="hd-unified-kpi-value">1,247</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Unified Activity and Actions Section */}
          <section aria-labelledby="activity-section" className="hd-m-8">
            <h2 id="activity-section" className="hd-heading-4 hd-m-6">
              Recent Activity & Quick Actions
            </h2>
            <div className="hd-grid hd-grid-cols-1 lg:hd-grid-cols-3 hd-gap-6">
              <div className="lg:col-span-2">
                <div className="hd-unified-card">
                  <div className="hd-unified-card-header">
                    <h3 className="hd-unified-card-title">Recent Activity</h3>
                  </div>
                  <div className="hd-unified-card-content">
                    <ActivityFeed
                      activities={activities}
                      maxItems={8}
                      showViewAll={true}
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="hd-unified-card">
                  <div className="hd-unified-card-header">
                    <h3 className="hd-unified-card-title">Quick Actions</h3>
                  </div>
                  <div className="hd-unified-card-content">
                    <QuickActions
                      actions={quickActions}
                      layout="grid"
                      showBadges={true}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      </div>
    </div>
  );
};

export default Dashboard;