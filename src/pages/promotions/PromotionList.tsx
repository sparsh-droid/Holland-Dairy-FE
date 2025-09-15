import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  Search, 
  Plus, 
  Filter, 
  Eye, 
  Edit,
  MoreHorizontal,
  Gift,
  Calendar,
  Users,
  Package,
  Percent,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Zap,
  Star,
  Target,
  Award,
  Download,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { getPromotions } from '@/mock/promotions';
import { Promotion } from '@/types';

const PromotionList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const { data: promotions, isLoading } = useQuery({
    queryKey: ['promotions'],
    queryFn: getPromotions,
  });

  const filteredPromotions = promotions?.filter(promotion => {
    const matchesSearch = promotion.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         promotion.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || promotion.status === statusFilter;
    const matchesType = typeFilter === 'all' || promotion.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25';
      case 'inactive': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
      case 'expired': return 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/25';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'inactive': return <Clock className="h-4 w-4" />;
      case 'expired': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'discount': return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25';
      case 'buy_get': return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25';
      case 'volume_discount': return 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25';
      case 'cashback': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'discount': return <Percent className="h-4 w-4" />;
      case 'buy_get': return <Gift className="h-4 w-4" />;
      case 'volume_discount': return <TrendingUp className="h-4 w-4" />;
      case 'cashback': return <Award className="h-4 w-4" />;
      default: return <Gift className="h-4 w-4" />;
    }
  };

  const isPromotionActive = (promotion: Promotion) => {
    const now = new Date();
    const startDate = new Date(promotion.startDate);
    const endDate = new Date(promotion.endDate);
    return now >= startDate && now <= endDate && promotion.status === 'active';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-20 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
            <div className="h-24 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl"></div>
              ))}
            </div>
            <div className="h-96 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Modern Header with Glass Effect */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-purple-600 to-pink-600 shadow-lg shadow-purple-500/25">
                <Gift className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-pink-800 dark:from-white dark:via-purple-200 dark:to-pink-200 bg-clip-text text-transparent">
                  Promotions & Campaigns
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Manage promotional campaigns and special offers
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 hover:border-gray-400/50 dark:hover:border-gray-500/50 transition-all duration-200 shadow-sm hover:shadow-md group">
                <Download className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                Export
              </button>
              <Link 
                to="/promotions/new" 
                className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-purple-700 to-pink-700 hover:from-purple-700 hover:via-purple-800 hover:to-pink-800 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-200 hover:scale-105"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Promotion
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Advanced Search & Filter Section */}
        <div className="mb-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                </div>
                <input
                  type="text"
                  placeholder="Search promotions by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-3.5 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="expired">Expired</option>
              </select>
              
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-4 py-3.5 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 text-gray-900 dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="discount">Discount</option>
                <option value="buy_get">Buy & Get</option>
                <option value="volume_discount">Volume Discount</option>
                <option value="cashback">Cashback</option>
              </select>
              
              <button className="inline-flex items-center justify-center px-4 py-3.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 hover:border-gray-400/50 dark:hover:border-gray-500/50 transition-all duration-200 shadow-sm hover:shadow-md group">
                <Filter className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                More Filters
              </button>
            </div>
          </div>
        </div>

        {/* Premium Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 rounded-2xl p-6 shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-semibold mb-1">Total Promotions</p>
                <p className="text-white text-3xl font-bold">{promotions?.length || 0}</p>
                <div className="flex items-center mt-2">
                  <ArrowUpRight className="h-4 w-4 text-purple-200 mr-1" />
                  <span className="text-purple-200 text-xs font-medium">+15% from last month</span>
                </div>
              </div>
              <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                <Gift className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
          </div>
          
          <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-2xl p-6 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm font-semibold mb-1">Active Campaigns</p>
                <p className="text-white text-3xl font-bold">
                  {promotions?.filter(p => p.status === 'active').length || 0}
                </p>
                <div className="flex items-center mt-2">
                  <Zap className="h-4 w-4 text-emerald-200 mr-1" />
                  <span className="text-emerald-200 text-xs font-medium">Running now</span>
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
                <p className="text-amber-100 text-sm font-semibold mb-1">Live Promotions</p>
                <p className="text-white text-3xl font-bold">
                  {promotions?.filter(p => isPromotionActive(p)).length || 0}
                </p>
                <div className="flex items-center mt-2">
                  <Star className="h-4 w-4 text-amber-200 mr-1" />
                  <span className="text-amber-200 text-xs font-medium">Customer facing</span>
                </div>
              </div>
              <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                <Target className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
          </div>
          
          <div className="group relative overflow-hidden bg-gradient-to-br from-rose-500 via-pink-600 to-rose-700 rounded-2xl p-6 shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-rose-100 text-sm font-semibold mb-1">Expired</p>
                <p className="text-white text-3xl font-bold">
                  {promotions?.filter(p => p.status === 'expired').length || 0}
                </p>
                <div className="flex items-center mt-2">
                  <AlertCircle className="h-4 w-4 text-rose-200 mr-1" />
                  <span className="text-rose-200 text-xs font-medium">Need review</span>
                </div>
              </div>
              <div className="flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl">
                <Clock className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/5 rounded-full"></div>
          </div>
        </div>

        {/* Premium Promotions Grid */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50/50 to-purple-50/30 dark:from-gray-800/50 dark:to-gray-700/30">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Promotions ({filteredPromotions?.length || 0})
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage your promotional campaigns effectively
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="inline-flex items-center justify-center w-10 h-10 text-gray-600 dark:text-gray-400 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600/80 transition-all duration-200 shadow-sm hover:shadow-md group">
                  <Sparkles className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>
          
          {filteredPromotions && filteredPromotions.length > 0 ? (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredPromotions.map((promotion) => (
                  <div key={promotion.id} className="group relative overflow-hidden bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-600/50 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                              {promotion.name}
                            </h3>
                            {isPromotionActive(promotion) && (
                              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25 animate-pulse">
                                <div className="w-2 h-2 rounded-full bg-white mr-2" />
                                LIVE
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-4 line-clamp-2">
                            {promotion.description}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 mb-6">
                        <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold shadow-sm ${getStatusColor(promotion.status)} hover:scale-105 transition-transform duration-200`}>
                          {getStatusIcon(promotion.status)}
                          {promotion.status.toUpperCase()}
                        </span>
                        <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold shadow-sm ${getTypeColor(promotion.type)} hover:scale-105 transition-transform duration-200`}>
                          {getTypeIcon(promotion.type)}
                          {promotion.type.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-lg">
                            <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <span className="text-gray-600 dark:text-gray-300 font-medium">
                            {new Date(promotion.startDate).toLocaleDateString()} - {new Date(promotion.endDate).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-lg">
                            <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                          </div>
                          <span className="text-gray-600 dark:text-gray-300 font-medium">
                            {promotion.applicableCustomers.length === 0 
                              ? 'All customers' 
                              : `${promotion.applicableCustomers.length} customers`}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 rounded-lg">
                            <Package className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                          </div>
                          <span className="text-gray-600 dark:text-gray-300 font-medium">
                            {promotion.applicableProducts.length === 0 
                              ? 'All products' 
                              : `${promotion.applicableProducts.length} products`}
                          </span>
                        </div>
                      </div>
                      
                      {/* Promotion Benefits */}
                      <div className="bg-gradient-to-r from-purple-50/80 to-pink-50/80 dark:from-purple-900/20 dark:to-pink-900/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center">
                          <Award className="h-4 w-4 mr-2 text-purple-600 dark:text-purple-400" />
                          Benefits
                        </h4>
                        <div className="space-y-2">
                          {promotion.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-3 text-sm">
                              <div className="flex items-center justify-center w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full">
                                <Percent className="h-3 w-3 text-white" />
                              </div>
                              <span className="text-gray-700 dark:text-gray-300 font-medium">
                                {benefit.type === 'percentage_discount' && `${benefit.value}% discount`}
                                {benefit.type === 'fixed_discount' && `ETB ${benefit.value} off`}
                                {benefit.type === 'free_product' && `Free ${benefit.freeQuantity} items`}
                                {benefit.type === 'cashback' && `${benefit.value}% cashback`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Conditions */}
                      {promotion.conditions.length > 0 && (
                        <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/80 dark:from-blue-900/20 dark:to-indigo-900/20 backdrop-blur-sm rounded-2xl p-4 mb-6">
                          <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center">
                            <Target className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                            Conditions
                          </h4>
                          <div className="space-y-2">
                            {promotion.conditions.map((condition, index) => (
                              <div key={index} className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                                {condition.type === 'min_quantity' && `Minimum ${condition.value} items`}
                                {condition.type === 'min_amount' && `Minimum ETB ${condition.value}`}
                                {condition.type === 'product_mix' && 'Specific product combination'}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex gap-3">
                        <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 hover:border-gray-400/50 dark:hover:border-gray-500/50 transition-all duration-200 shadow-sm hover:shadow-md group">
                          <Eye className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                          View Details
                        </button>
                        <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-purple-700 to-pink-700 hover:from-purple-700 hover:via-purple-800 hover:to-pink-800 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-200 hover:scale-105">
                          <Edit className="h-4 w-4" />
                          Edit
                        </button>
                        <button className="inline-flex items-center justify-center w-12 h-12 text-gray-600 dark:text-gray-400 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm hover:shadow-md group">
                          <MoreHorizontal className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-6">
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 rounded-2xl mb-6">
                <Gift className="h-10 w-10 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No promotions found</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center mb-8 max-w-md">
                {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                  ? 'Try adjusting your filters to see more promotions.'
                  : 'Get started by creating your first promotional campaign.'}
              </p>
              <Link
                to="/promotions/new"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-purple-700 to-pink-700 hover:from-purple-700 hover:via-purple-800 hover:to-pink-800 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-200 hover:scale-105"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Promotion
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromotionList;