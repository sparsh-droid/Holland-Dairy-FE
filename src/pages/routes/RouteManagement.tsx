import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Route as RouteIcon,
  MapPin,
  Clock,
  Users,
  TrendingUp,
  Navigation,
  Calendar,
  Filter,
  Search,
  Plus,
  Download,
  Eye,
  Edit,
  MoreHorizontal,
  Play,
  CheckCircle,
  AlertTriangle,
  Timer,
  Target,
  Activity,
  Zap,
  Map,
  UserCheck,
  BarChart3
} from 'lucide-react';
import { 
  getRoutes, 
  getJourneyTracking, 
  getRouteAnalytics, 
  getSalesReps,
  getRoutePerformance,
  getVisitLocations
} from '@/mock/routes';
import { Route, JourneyTracking, RouteAnalytics, SalesRep, RoutePerformance, VisitLocation } from '@/types/route';

const RouteManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'planning' | 'tracking' | 'visits' | 'assignment' | 'analytics'>('planning');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Data fetching
  const { data: routes, isLoading: routesLoading } = useQuery({
    queryKey: ['routes'],
    queryFn: getRoutes,
  });

  const { data: journeyTracking, isLoading: trackingLoading } = useQuery({
    queryKey: ['journey-tracking'],
    queryFn: getJourneyTracking,
  });

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['route-analytics'],
    queryFn: getRouteAnalytics,
  });

  const { data: salesReps, isLoading: salesRepsLoading } = useQuery({
    queryKey: ['sales-reps'],
    queryFn: getSalesReps,
  });

  const { data: performance, isLoading: performanceLoading } = useQuery({
    queryKey: ['route-performance'],
    queryFn: getRoutePerformance,
  });

  const { data: visitLocations, isLoading: visitLocationsLoading } = useQuery({
    queryKey: ['visit-locations'],
    queryFn: () => getVisitLocations(),
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25';
      case 'in_progress': return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25';
      case 'scheduled': return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25';
      case 'delayed': return 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/25';
      case 'on_time': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25';
      case 'draft': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'in_progress': return <Play className="h-4 w-4" />;
      case 'scheduled': return <Calendar className="h-4 w-4" />;
      case 'delayed': return <AlertTriangle className="h-4 w-4" />;
      case 'on_time': return <CheckCircle className="h-4 w-4" />;
      case 'draft': return <Edit className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (routesLoading || trackingLoading || analyticsLoading || salesRepsLoading || performanceLoading || visitLocationsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-20 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
            <div className="h-16 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-2xl"></div>
              ))}
            </div>
            <div className="h-96 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  const filteredRoutes = routes?.filter(route => {
    const matchesSearch = route.routeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         route.routeCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || route.status === statusFilter;
    return matchesSearch && matchesStatus;
  }) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 shadow-lg shadow-indigo-500/25">
                <RouteIcon className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 dark:from-white dark:via-indigo-200 dark:to-purple-200 bg-clip-text text-transparent">
                  Route Management
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Plan, track, and optimize delivery routes
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm hover:shadow-md group">
                <Download className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                Export
              </button>
              <button className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-700 to-pink-700 hover:from-indigo-700 hover:via-purple-800 hover:to-pink-800 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-200 hover:scale-105">
                <Plus className="h-4 w-4 mr-2" />
                New Route
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-2">
            <nav className="flex space-x-2">
              {[
                { id: 'planning', label: 'Route Planning', icon: RouteIcon },
                { id: 'tracking', label: 'Journey Tracking', icon: Navigation },
                { id: 'visits', label: 'Visit Management', icon: MapPin },
                { id: 'assignment', label: 'Sales Rep Assignment', icon: Users },
                { id: 'analytics', label: 'Performance Analytics', icon: TrendingUp }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Analytics Cards */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-2xl p-6 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-semibold mb-1">Total Routes</p>
                  <p className="text-white text-3xl font-bold">{analytics.totalRoutes}</p>
                  <div className="flex items-center mt-2">
                    <Activity className="h-4 w-4 text-blue-200 mr-1" />
                    <span className="text-blue-200 text-xs font-medium">{analytics.activeRoutes} active</span>
                  </div>
                </div>
                <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <RouteIcon className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
            </div>

            <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-2xl p-6 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-semibold mb-1">On-Time %</p>
                  <p className="text-white text-3xl font-bold">{analytics.onTimePercentage}%</p>
                  <div className="flex items-center mt-2">
                    <Target className="h-4 w-4 text-emerald-200 mr-1" />
                    <span className="text-emerald-200 text-xs font-medium">Performance target</span>
                  </div>
                </div>
                <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <CheckCircle className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
            </div>

            <div className="group relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 rounded-2xl p-6 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-amber-100 text-sm font-semibold mb-1">Avg Delay</p>
                  <p className="text-white text-3xl font-bold">{analytics.averageDelay}m</p>
                  <div className="flex items-center mt-2">
                    <Timer className="h-4 w-4 text-amber-200 mr-1" />
                    <span className="text-amber-200 text-xs font-medium">Minutes behind</span>
                  </div>
                </div>
                <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <Clock className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
            </div>

            <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl p-6 shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-semibold mb-1">Efficiency</p>
                  <p className="text-white text-3xl font-bold">{analytics.efficiency}%</p>
                  <div className="flex items-center mt-2">
                    <Zap className="h-4 w-4 text-purple-200 mr-1" />
                    <span className="text-purple-200 text-xs font-medium">Overall rating</span>
                  </div>
                </div>
                <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
            </div>
          </div>
        )}

        {/* Content based on active tab */}
        {activeTab === 'planning' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors duration-200" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search routes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white"
                  />
                </div>
                
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-3.5 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-200 text-gray-900 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                
                <button className="inline-flex items-center justify-center px-4 py-3.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm hover:shadow-md group">
                  <Filter className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                  More Filters
                </button>
              </div>
            </div>

            {/* Routes Table */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50/50 to-indigo-50/30 dark:from-gray-800/50 dark:to-gray-700/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Route Plans ({filteredRoutes.length})
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Manage and optimize delivery routes
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-gray-50/80 to-indigo-50/50 dark:from-gray-800/80 dark:to-gray-700/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Route</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Sales Rep</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Customers</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Schedule</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Distance</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
                    {filteredRoutes.map((route) => (
                      <tr key={route.id} className="group hover:bg-gradient-to-r hover:from-indigo-50/30 hover:to-purple-50/20 dark:hover:from-gray-700/30 dark:hover:to-gray-600/20 transition-all duration-200">
                        <td className="px-6 py-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg shadow-indigo-500/25">
                              <RouteIcon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                                {route.routeName}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                {route.routeCode}
                              </div>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-xl flex items-center justify-center mr-3">
                              <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                                {route.assignedSalesRep.name}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                {route.assignedSalesRep.status}
                              </div>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl flex items-center justify-center mr-3">
                              <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <span className="text-sm font-bold text-gray-900 dark:text-white">
                              {route.customers.length} customers
                            </span>
                          </div>
                        </td>
                        
                        <td className="px-6 py-5">
                          <div>
                            <div className="text-sm font-semibold text-gray-900 dark:text-white">
                              {route.plannedStartTime} - {route.plannedEndTime}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                              {route.frequency}
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-5">
                          <div className="text-sm font-bold text-gray-900 dark:text-white">
                            {route.totalDistance} km
                          </div>
                        </td>
                        
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold ${getStatusColor(route.status)} hover:scale-105 transition-transform duration-200`}>
                            {getStatusIcon(route.status)}
                            {route.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        
                        <td className="px-6 py-5">
                          <div className="flex items-center space-x-2">
                            <button className="inline-flex items-center justify-center w-9 h-9 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md group">
                              <Eye className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                            </button>
                            <button className="inline-flex items-center justify-center w-9 h-9 text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md group">
                              <MoreHorizontal className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs with placeholder content */}
        {activeTab !== 'planning' && (
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50/50 to-indigo-50/30 dark:from-gray-800/50 dark:to-gray-700/30">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {activeTab === 'tracking' && 'Journey Tracking'}
                {activeTab === 'visits' && 'Visit Management'}
                {activeTab === 'assignment' && 'Sales Rep Assignment'}
                {activeTab === 'analytics' && 'Performance Analytics'}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {activeTab === 'tracking' && 'Real-time route progress monitoring'}
                {activeTab === 'visits' && 'Track visit status and timing for each customer'}
                {activeTab === 'assignment' && 'Manage sales rep route assignments'}
                {activeTab === 'analytics' && 'Route efficiency metrics and KPIs'}
              </p>
            </div>
            <div className="p-8">
              <div className="text-center text-gray-600 dark:text-gray-400">
                {activeTab === 'tracking' && <Navigation className="h-16 w-16 mx-auto mb-4" />}
                {activeTab === 'visits' && <Map className="h-16 w-16 mx-auto mb-4" />}
                {activeTab === 'assignment' && <UserCheck className="h-16 w-16 mx-auto mb-4" />}
                {activeTab === 'analytics' && <BarChart3 className="h-16 w-16 mx-auto mb-4" />}
                <h3 className="text-lg font-semibold mb-2">
                  {activeTab === 'tracking' ? 'Journey Tracking Dashboard' :
                   activeTab === 'visits' ? 'Visit Management Interface' :
                   activeTab === 'assignment' ? 'Sales Rep Assignment Panel' :
                   'Performance Analytics Dashboard'}
                </h3>
                <p className="text-sm">
                  {activeTab === 'tracking' ? 'Real-time tracking interface would be implemented here' :
                   activeTab === 'visits' ? 'Interactive map and visit management would be implemented here' :
                   activeTab === 'assignment' ? 'Sales rep assignment interface would be implemented here' :
                   'Performance charts and analytics would be implemented here'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RouteManagement;