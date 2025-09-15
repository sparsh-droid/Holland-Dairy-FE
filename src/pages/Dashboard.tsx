import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  ShoppingCart, 
  DollarSign, 
  Package,
  AlertTriangle,
  Calendar,
  MapPin,
  Target,
  BarChart3,
  Activity,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Plus,
  Bell,
  Settings
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [timeRange]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-full mx-auto px-6 py-8">
          <div className="animate-pulse space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                <div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
                </div>
              </div>
              <div className="flex space-x-3">
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl w-32"></div>
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl w-32"></div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-full mx-auto px-6 py-8">
        {/* Clean Modern Header */}
        <div className="mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <BarChart3 className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Dashboard
                  </h1>
                  <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">
                    Welcome back! Here's what's happening with your business today.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 flex-shrink-0">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="7">Last 7 days</option>
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 3 months</option>
                  <option value="365">Last year</option>
                </select>
                <button className="px-4 md:px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span className="hidden sm:inline">Export Report</span>
                  <span className="sm:hidden">Export</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Modern KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {/* Total Revenue */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <div className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm">
                  <span className="text-white text-sm font-semibold flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +12.5%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium mb-2">Total Revenue</p>
                <p className="text-white text-3xl font-bold">ETB 2,847,500</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
          </div>

          {/* Active Customers */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm">
                  <span className="text-white text-sm font-semibold flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +8.2%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium mb-2">Active Customers</p>
                <p className="text-white text-3xl font-bold">1,247</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
          </div>

          {/* Total Orders */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <ShoppingCart className="h-8 w-8 text-white" />
                </div>
                <div className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm">
                  <span className="text-white text-sm font-semibold flex items-center">
                    <TrendingDown className="h-4 w-4 mr-1" />
                    -2.1%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium mb-2">Total Orders</p>
                <p className="text-white text-3xl font-bold">3,892</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
          </div>

          {/* Products Sold */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <div className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm">
                  <span className="text-white text-sm font-semibold flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +15.3%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium mb-2">Products Sold</p>
                <p className="text-white text-3xl font-bold">28,456</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Sales Trend Chart */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Sales Trend</h3>
                  <p className="text-gray-600 dark:text-gray-400">Monthly performance overview</p>
                </div>
              </div>
              <div className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl shadow-lg">
                <span className="font-bold flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  +12.5%
                </span>
              </div>
            </div>
            <div className="h-80 bg-gradient-to-br from-gray-50 to-blue-50/50 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center border border-gray-200/50 dark:border-gray-600/50">
              <div className="text-center">
                <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">Sales Chart Visualization</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm">Interactive chart will be displayed here</p>
              </div>
            </div>
          </div>

          {/* Sales by Category */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Package className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Sales by Category</h3>
                <p className="text-gray-600 dark:text-gray-400">Product category breakdown</p>
              </div>
            </div>
            <div className="h-80 bg-gradient-to-br from-gray-50 to-orange-50/50 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center border border-gray-200/50 dark:border-gray-600/50">
              <div className="text-center">
                <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">Category Distribution</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm">Pie chart visualization will be displayed here</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Top Products */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Top Products</h3>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Fresh Milk 1L', sales: 'ETB 245,000', growth: '+15%', color: 'from-blue-500 to-cyan-500' },
                { name: 'Greek Yogurt 500g', sales: 'ETB 189,000', growth: '+8%', color: 'from-green-500 to-emerald-500' },
                { name: 'Cheddar Cheese 200g', sales: 'ETB 156,000', growth: '+12%', color: 'from-orange-500 to-amber-500' },
                { name: 'Butter 250g', sales: 'ETB 134,000', growth: '+5%', color: 'from-purple-500 to-pink-500' }
              ].map((product, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-all duration-300 group">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${product.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Package className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{product.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{product.sales}</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold">
                    {product.growth}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Activities</h3>
            </div>
            <div className="space-y-4">
              {[
                { action: 'New order from Addis Supermarket', time: '2 minutes ago', icon: <ShoppingCart className="h-5 w-5" />, color: 'from-blue-500 to-cyan-500' },
                { action: 'Payment received from Merkato Mini Market', time: '15 minutes ago', icon: <DollarSign className="h-5 w-5" />, color: 'from-green-500 to-emerald-500' },
                { action: 'Low stock alert: Fresh Milk 1L', time: '1 hour ago', icon: <AlertTriangle className="h-5 w-5" />, color: 'from-yellow-500 to-orange-500' },
                { action: 'Route completed by Sales Rep #3', time: '2 hours ago', icon: <MapPin className="h-5 w-5" />, color: 'from-purple-500 to-pink-500' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-all duration-300 group">
                  <div className={`w-12 h-12 bg-gradient-to-br ${activity.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform flex-shrink-0`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Quick Stats</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Average Order Value', value: 'ETB 732', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
                { label: 'Customer Retention', value: '87.5%', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30' },
                { label: 'On-time Delivery', value: '94.2%', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
                { label: 'Active Routes', value: '12', color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
                { label: 'Pending Orders', value: '23', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30' },
                { label: 'Low Stock Items', value: '5', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30' }
              ].map((stat, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-all duration-300 group">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{stat.label}</span>
                  <div className={`px-4 py-2 ${stat.bg} rounded-xl`}>
                    <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
