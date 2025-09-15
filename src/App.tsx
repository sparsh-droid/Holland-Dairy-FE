import React from 'react';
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
import LoginPage from '@/pages/auth/LoginPage';

// Page Components
import Dashboard from '@/pages/Dashboard';
import CustomerList from '@/pages/customers/CustomerList';
import CustomerDetail from '@/pages/customers/CustomerDetail';
import ProductList from '@/pages/products/ProductList';
import OrderList from '@/pages/orders/OrderList';
import NewOrder from '@/pages/orders/NewOrder';
import OrderDetail from '@/pages/orders/OrderDetail';
import VanStock from '@/pages/inventory/VanStock';
import DepotStock from '@/pages/inventory/DepotStock';
import VanSales from '@/pages/van-sales/VanSales';
import ReturnsList from '@/pages/returns/ReturnsList';
import NewReturn from '@/pages/returns/NewReturn';
import ReturnDetail from '@/pages/returns/ReturnDetail';
import ReturnsAnalytics from '@/pages/returns/ReturnsAnalytics';
import PaymentList from '@/pages/payments/PaymentList';
import NewPayment from '@/pages/payments/NewPayment';
import PromotionList from '@/pages/promotions/PromotionList';
import RouteManagement from '@/pages/routes/RouteManagement';
import JourneyDetail from '@/pages/routes/JourneyDetail';
import AssetList from '@/pages/assets/AssetList';
import AssetAudit from '@/pages/assets/AssetAudit';
import CompetitorIntelligence from '@/pages/competitor/CompetitorIntelligence';
import NewCompetitorEntry from '@/pages/competitor/NewCompetitorEntry';
import Reports from '@/pages/reports/Reports';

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
                        </Layout>
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </div>
            </Router>
          </ToastProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;