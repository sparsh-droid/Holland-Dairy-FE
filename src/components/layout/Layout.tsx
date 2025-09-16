import React from 'react';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';
import { useOfflineStore } from '@/store/offlineStore';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Breadcrumb from '@/components/ui/breadcrumb';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  const { sidebarCollapsed, colorScheme } = useThemeStore();
  const { isOnline, syncInProgress, getPendingSyncCount } = useOfflineStore();
  const pendingSyncCount = getPendingSyncCount();

  // Apply color scheme to document
  React.useEffect(() => {
    document.documentElement.setAttribute('data-color-scheme', colorScheme);
  }, [colorScheme]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
      {/* Enhanced Sidebar with glass effect */}
      <div className={cn(
        // Off-canvas on mobile, collapsible width on large screens
        'fixed left-0 top-0 z-40 h-screen sidebar-enhanced transition-transform duration-300 ease-in-out w-64',
        sidebarCollapsed
          ? '-translate-x-full lg:translate-x-0 lg:w-16'
          : 'translate-x-0 lg:w-64'
      )}>
        <Sidebar />
      </div>

      {/* Main Content Area - Dynamic width based on sidebar */}
      <div className={cn(
        'transition-all duration-300 ease-in-out min-h-screen relative',
        // Do not offset content on mobile; only on lg screens
        sidebarCollapsed ? 'ml-0 lg:ml-16' : 'ml-0 lg:ml-64'
      )}>
        {/* Enhanced vertical divider with gradient */}
        <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-gray-300/50 to-transparent dark:via-gray-600/50"></div>
        
        {/* Page Content */}
        <main className="min-h-screen">
          {/* Enhanced Unified Top Navigation Bar */}
          <div className="topbar-enhanced sticky top-0 z-30 hd-animate-slide-in">
            <div className="flex items-center justify-between h-16 px-6">
              {/* Left side - Mobile menu + Enhanced Breadcrumb */}
              <div className="flex items-center gap-6">
                <button
                  onClick={() => useThemeStore.getState().toggleSidebar()}
                  className="lg:hidden p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-800/50 transition-all duration-200 hover-lift focus-ring"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                
                {/* Enhanced Breadcrumb */}
                <nav className="flex items-center space-x-3 text-sm">
                  <a href="/" className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 hover-lift focus-ring rounded-lg p-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
                      <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
                      </svg>
                    </div>
                    <span className="font-medium">Home</span>
                  </a>
                  <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-gray-900 dark:text-white font-semibold px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 rounded-lg">Dashboard</span>
                </nav>
              </div>

              {/* Right side - Enhanced status indicators, notifications, user profile */}
              <div className="flex items-center gap-4">
                {/* Enhanced Status Indicators Group */}
                <div className="flex items-center gap-3">
                  {/* Enhanced Connection Status */}
                  <div className={cn(
                    'status-enhanced flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover-lift',
                    isOnline
                      ? 'status-success animate-glow'
                      : 'status-error'
                  )}>
                    <div className={cn(
                      'w-2.5 h-2.5 rounded-full',
                      isOnline ? 'bg-emerald-500' : 'bg-rose-500'
                    )} />
                    <span className="hidden sm:inline tracking-wide">{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
                  </div>

                  {/* Enhanced All Data Synced Indicator */}
                  {isOnline && !syncInProgress && pendingSyncCount === 0 && (
                    <div className="status-enhanced status-success flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold animate-glow">
                      <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="hidden sm:inline tracking-wide">SYNCED</span>
                    </div>
                  )}

                  {/* Enhanced Sync Status */}
                  {pendingSyncCount > 0 && (
                    <button
                      onClick={() => useOfflineStore.getState().syncRecords()}
                      disabled={syncInProgress || !isOnline}
                      className="btn-enhanced hd-btn-primary text-xs font-semibold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg className={cn('h-3.5 w-3.5', syncInProgress && 'animate-spin')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span className="hidden sm:inline">
                        {syncInProgress ? 'SYNCING...' : `SYNC (${pendingSyncCount})`}
                      </span>
                    </button>
                  )}
                </div>

                {/* Enhanced Notifications */}
                <button className="relative p-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all duration-200 hover-lift focus-ring">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.07 2.82l3.12 3.12M7.05 5.84L3.93 2.72M17.66 9.84l3.12-3.12M14.64 12.86l3.12 3.12" />
                  </svg>
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                    3
                  </span>
                </button>

                {/* Enhanced User Profile */}
                <div className="flex items-center gap-3 p-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all duration-200 hover-lift cursor-pointer focus-ring">
                  <div className="w-10 h-10 hd-gradient-primary rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200">
                    <span className="text-white font-bold text-sm">
                      {user?.name?.charAt(0)?.toUpperCase() || 'S'}
                    </span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-shadow">{user?.name || 'System Administrator'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize font-medium">
                      {user?.role?.replace('_', ' ') || 'Admin'}
                    </p>
                  </div>
                  <svg className="h-4 w-4 transition-transform duration-200 hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Page Content */}
          <div className="p-6 hd-animate-fade-in">
            {children}
          </div>
        </main>
      </div>

      {/* Enhanced Status Indicators */}
      <div className="fixed bottom-6 left-6 z-50 space-y-3">
        {/* Offline Indicator */}
        {!isOnline && (
          <div className="bg-red-500/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-xl border border-red-400/20 animate-slide-up">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse shadow-white/50 shadow-lg"></div>
              <div>
                <span className="text-sm font-semibold block">Offline Mode</span>
                <span className="text-xs opacity-90">Limited functionality available</span>
              </div>
            </div>
          </div>
        )}

        {/* Sync Indicator */}
        {syncInProgress && (
          <div className="bg-blue-500/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-xl border border-blue-400/20 animate-slide-up">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <div>
                <span className="text-sm font-semibold block">Syncing Data</span>
                <span className="text-xs opacity-90">Please wait...</span>
              </div>
            </div>
          </div>
        )}

        {/* Pending Sync Count */}
        {pendingSyncCount > 0 && !syncInProgress && (
          <div className="bg-orange-500/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-xl border border-orange-400/20 animate-slide-up">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-white rounded-full"></div>
              <div>
                <span className="text-sm font-semibold block">
                  {pendingSyncCount} item{pendingSyncCount > 1 ? 's' : ''} pending sync
                </span>
                <span className="text-xs opacity-90">Will sync when online</span>
              </div>
            </div>
          </div>
        )}
      </div>


      {/* Mobile Overlay for Sidebar */}
      <div 
        className={cn(
          'fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300',
          sidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        )}
        onClick={() => useThemeStore.getState().toggleSidebar()}
        aria-hidden="true"
      />
    </div>
  );
};

export default Layout;
