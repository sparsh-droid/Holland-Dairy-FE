import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { useOfflineStore } from '@/store/offlineStore';

// Providers
import ThemeProvider from '@/components/providers/ThemeProvider';
import ToastProvider from '@/components/providers/ToastProvider';
import ErrorBoundary from '@/components/ui/error-boundary';

// Layout Components
import Layout from '@/components/layout/Layout';

// Lazy-loaded Page Components (route-level code splitting)
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const CustomerList = lazy(() => import('@/pages/customers/CustomerList'));
const CustomerDetail = lazy(() => import('@/pages/customers/CustomerDetail'));
const ProductList = lazy(() => import('@/pages/products/ProductList'));
const OrderList = lazy(() => import('@/pages/orders/OrderList'));
const NewOrder = lazy(() => import('@/pages/orders/NewOrder'));
const OrderDetail = lazy(() => import('@/pages/orders/OrderDetail'));
const VanStock = lazy(() => import('@/pages/inventory/VanStock'));
const DepotStock = lazy(() => import('@/pages/inventory/DepotStock'));
const VanSales = lazy(() => import('@/pages/van-sales/VanSales'));
const ReturnsList = lazy(() => import('@/pages/returns/ReturnsList'));
const NewReturn = lazy(() => import('@/pages/returns/NewReturn'));
const ReturnDetail = lazy(() => import('@/pages/returns/ReturnDetail'));
const ReturnsAnalytics = lazy(() => import('@/pages/returns/ReturnsAnalytics'));
const PaymentList = lazy(() => import('@/pages/payments/PaymentList'));
const NewPayment = lazy(() => import('@/pages/payments/NewPayment'));
const PromotionList = lazy(() => import('@/pages/promotions/PromotionList'));
const RouteManagement = lazy(() => import('@/pages/routes/RouteManagement'));
const NewRoute = lazy(() => import('@/pages/routes/NewRoute'));
const JourneyDetail = lazy(() => import('@/pages/routes/JourneyDetail'));
const AssetList = lazy(() => import('@/pages/assets/AssetList'));
const AssetAudit = lazy(() => import('@/pages/assets/AssetAudit'));
const CompetitorIntelligence = lazy(() => import('@/pages/competitor/CompetitorIntelligence'));
const NewCompetitorEntry = lazy(() => import('@/pages/competitor/NewCompetitorEntry'));
const Reports = lazy(() => import('@/pages/reports/Reports'));

import './App.css';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Public Route Component (redirect if authenticated)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  // Initialize offline store and auto-login for demo
  React.useEffect(() => {
    const offlineStore = useOfflineStore.getState();
    offlineStore.setOnlineStatus(navigator.onLine);

    // Auto-login for demo purposes
    const authStore = useAuthStore.getState();
    if (!authStore.isAuthenticated) {
      authStore.login('admin', 'password');
    }

    // Listen for online/offline events
    const handleOnline = () => offlineStore.setOnlineStatus(true);
    const handleOffline = () => offlineStore.setOnlineStatus(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <ErrorBoundary showDetails={process.env.NODE_ENV === 'development'}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ToastProvider>
            <Router>
              <div className="App">
                <Suspense fallback={null}>
                  <Routes>
                  {/* Public Routes */}
                  <Route
                    path="/login"
                    element={
                      <PublicRoute>
                        <LoginPage />
                      </PublicRoute>
                    }
                  />

                  {/* Protected Routes */}
                  <Route
                    path="/*"
                    element={
                      <ProtectedRoute>
                        <Layout>
                          <Suspense fallback={null}>
                            <Routes>
                              {/* Dashboard */}
                              <Route path="/dashboard" element={<Dashboard />} />
                              <Route path="/" element={<Navigate to="/dashboard" replace />} />

                            {/* Customers */}
                            <Route path="/customers" element={<CustomerList />} />
                            <Route path="/customers/:id" element={<CustomerDetail />} />

                            {/* Products */}
                            <Route path="/products" element={<ProductList />} />

                            {/* Orders */}
                            <Route path="/orders" element={<OrderList />} />
                            <Route path="/orders/new" element={<NewOrder />} />
                            <Route path="/orders/:id" element={<OrderDetail />} />

                            {/* Inventory */}
                            <Route path="/inventory" element={<Navigate to="/inventory/van" replace />} />
                            <Route path="/inventory/van" element={<VanStock />} />
                            <Route path="/inventory/depot" element={<DepotStock />} />

                            {/* Van Sales */}
                            <Route path="/van-sales" element={<VanSales />} />

                            {/* Returns */}
                            <Route path="/returns" element={<ReturnsList />} />
                            <Route path="/returns/new" element={<NewReturn />} />
                            <Route path="/returns/:id" element={<ReturnDetail />} />
                            <Route path="/returns/analytics" element={<ReturnsAnalytics />} />

                            {/* Payments */}
                            <Route path="/payments" element={<PaymentList />} />
                            <Route path="/payments/new" element={<NewPayment />} />

                            {/* Promotions */}
                            <Route path="/promotions" element={<PromotionList />} />

                            {/* Routes & Journey */}
                            <Route path="/routes" element={<RouteManagement />} />
                            <Route path="/routes/new" element={<NewRoute />} />
                            <Route path="/routes/:id/journey" element={<JourneyDetail />} />

                            {/* Assets (POSM) */}
                            <Route path="/assets" element={<AssetList />} />
                            <Route path="/assets/:id/audit" element={<AssetAudit />} />

                            {/* Competitor Intelligence */}
                            <Route path="/competitors" element={<CompetitorIntelligence />} />
                            <Route path="/competitors/new" element={<NewCompetitorEntry />} />

                            {/* Reports */}
                            <Route path="/reports" element={<Reports />} />

                            {/* Catch all - redirect to dashboard */}
                              <Route path="*" element={<Navigate to="/dashboard" replace />} />
                            </Routes>
                          </Suspense>
                        </Layout>
                      </ProtectedRoute>
                    }
                  />
                  </Routes>
                </Suspense>
              </div>
            </Router>
          </ToastProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
