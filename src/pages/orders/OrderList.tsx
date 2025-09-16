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
  Calendar,
  User,
  Package,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Truck,
  ShoppingCart,
  TrendingUp,
  FileText,
  Download,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { getOrders } from '@/mock/orders';
import { Order } from '@/types';

const OrderList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: getOrders,
  });

  const filteredOrders = orders?.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesDate = dateFilter === 'all' || 
                       (dateFilter === 'today' && new Date(order.orderDate).toDateString() === new Date().toDateString()) ||
                       (dateFilter === 'week' && new Date(order.orderDate) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft': return <Edit className="h-4 w-4" />;
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'processing': return <Clock className="h-4 w-4" />;
      case 'shipped': return <Truck className="h-4 w-4" />;
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
      case 'confirmed': return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25';
      case 'processing': return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg shadow-yellow-500/25';
      case 'shipped': return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25';
      case 'delivered': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25';
      case 'cancelled': return 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/25';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25';
      case 'partial': return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg shadow-yellow-500/25';
      case 'pending': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
      case 'overdue': return 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/25';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/25';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-20 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
            <div className="h-24 bg-white/70 dark:bg-gray-800/70 rounded-2xl"></div>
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

  return (
    <div className="hd-page-bg hd-typography-lock">
      {/* Unified Header */}
      <div className="hd-page-header">
        <div className="hd-container">
          <div className="hd-page-header-content">
            <div className="hd-page-header-info">
              <div className="hd-page-header-icon">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="hd-page-title">Order Management</h1>
                <p className="hd-page-subtitle">Manage and track all customer orders</p>
              </div>
            </div>
            <div className="hd-flex hd-items-center hd-gap-3">
              <button className="hd-unified-btn hd-unified-btn-secondary">
                <Download className="h-4 w-4" />
                Export
              </button>
              <Link to="/orders/new" className="hd-unified-btn hd-unified-btn-primary">
                <Plus className="h-4 w-4" />
                New Order
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="hd-container">
        {/* Unified Filters */}
        <div className="hd-unified-filters">
          <div className="hd-unified-filters-grid">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
              </div>
              <input
                type="text"
                placeholder="Search orders by number or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hd-unified-form-input pl-12"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="hd-unified-form-input"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="confirmed">Confirmed</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="hd-unified-form-input"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            
            <button className="hd-unified-btn hd-unified-btn-secondary">
              <Filter className="h-4 w-4" />
              More Filters
            </button>
          </div>
        </div>

        {/* Unified KPI Cards */}
        <div className="hd-unified-kpi-grid">
          <div className="hd-unified-kpi-card orders">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <Package className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Total Orders</h3>
                <p className="hd-unified-kpi-value">{orders?.length || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card completed">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <CheckCircle className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Delivered</h3>
                <p className="hd-unified-kpi-value">{orders?.filter(o => o.status === 'delivered').length || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card pending">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <Clock className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Processing</h3>
                <p className="hd-unified-kpi-value">{orders?.filter(o => o.status === 'processing').length || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card revenue">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <DollarSign className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Total Value</h3>
                <p className="hd-unified-kpi-value">ETB {orders?.reduce((sum, o) => sum + o.total, 0).toLocaleString() || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Table */}
        <div className="hd-unified-card">
          <div className="hd-unified-card-header">
            <div className="hd-flex hd-items-center hd-justify-between">
              <div>
                <h2 className="hd-unified-card-title">
                  Orders ({filteredOrders?.length || 0})
                </h2>
                <p className="hd-body-small hd-m-1">
                  Manage your order pipeline efficiently
                </p>
              </div>
              <div className="hd-flex hd-items-center hd-gap-2">
                <button className="hd-unified-btn hd-unified-btn-secondary hd-p-2">
                  <FileText className="h-4 w-4" />
                </button>
                <button className="hd-unified-btn hd-unified-btn-secondary hd-p-2">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          
          {filteredOrders && filteredOrders.length > 0 ? (
            <div className="hd-overflow-x-auto">
              <table className="hd-unified-table text-sm">
                <thead>
                  <tr>
                    <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Order</th>
                    <th className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Customer</th>
                    <th className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3 text-left whitespace-nowrap">Date</th>
                    <th className="hidden xl:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Items</th>
                    <th className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3 text-left whitespace-nowrap">Total</th>
                    <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Status</th>
                    <th className="hidden xl:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Payment</th>
                    <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="group hd-transition-all text-sm">
                      <td className="px-3 sm:px-4 md:px-6 py-3">
                        <div className="hd-flex hd-items-center">
                          <div className="hd-unified-kpi-icon w-10 h-10 sm:w-12 sm:h-12 mr-3 sm:mr-4 group-hover:hd-shadow-lg hd-transition-all">
                            <FileText className="h-5 w-5 sm:h-6 sm:w-6" />
                          </div>
                          <div className="min-w-[10rem] sm:min-w-[12rem]">
                            <div className="hd-body hd-font-bold group-hover:hd-text-primary hd-transition-all hd-whitespace-nowrap">
                              {order.orderNumber}
                            </div>
                            <div className="hd-caption hd-break-words">
                              ID: {order.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="hd-flex hd-items-center">
                          <div className="hd-unified-kpi-icon w-10 h-10 mr-3">
                            <User className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="hd-body hd-font-semibold">
                              {order.customer.name}
                            </div>
                            <div className="hd-caption">
                              {order.customer.code}
                            </div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="hd-flex hd-items-center flex-nowrap whitespace-nowrap">
                          <div className="hd-unified-kpi-icon w-10 h-10 mr-3">
                            <Calendar className="h-5 w-5" />
                          </div>
                          <div className="flex items-baseline gap-2 whitespace-nowrap">
                            <span className="hd-body hd-font-semibold">
                              {new Date(order.orderDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </span>
                            <span className="hd-caption">
                              {new Date(order.orderDate).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden xl:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="hd-flex hd-items-center">
                          <div className="hd-unified-kpi-icon w-10 h-10 mr-3">
                            <Package className="h-5 w-5" />
                          </div>
                          <span className="hd-body hd-font-bold">
                            {order.items.length} items
                          </span>
                        </div>
                      </td>
                      
                      <td className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="whitespace-nowrap">
                          <div className="hd-heading-6 whitespace-nowrap">
                            ETB {order.total.toLocaleString()}
                          </div>
                          {order.discountAmount > 0 && (
                            <div className="hd-caption hd-text-success">
                              -{order.discountAmount.toLocaleString()} discount
                            </div>
                          )}
                        </div>
                      </td>
                      
                      <td className="px-3 sm:px-4 md:px-6 py-3">
                        <span className={`hd-unified-badge ${
                          order.status === 'delivered' ? 'hd-unified-badge-success' :
                          order.status === 'processing' ? 'hd-unified-badge-warning' :
                          order.status === 'cancelled' ? 'hd-unified-badge-error' :
                          order.status === 'confirmed' ? 'hd-unified-badge-info' :
                          'hd-unified-badge-neutral'
                        }`}>
                          {getStatusIcon(order.status)}
                          {order.status.toUpperCase()}
                        </span>
                      </td>
                      
                      <td className="hidden xl:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <span className={`hd-unified-badge ${
                          order.paymentStatus === 'paid' ? 'hd-unified-badge-success' :
                          order.paymentStatus === 'partial' ? 'hd-unified-badge-warning' :
                          order.paymentStatus === 'overdue' ? 'hd-unified-badge-error' :
                          'hd-unified-badge-neutral'
                        }`}>
                          <div className="w-2 h-2 hd-rounded-full bg-white mr-2" />
                          {order.paymentStatus.toUpperCase()}
                        </span>
                      </td>
                      
                      <td className="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap">
                        <div className="hd-flex hd-items-center hd-gap-2 flex-nowrap whitespace-nowrap">
                          <Link
                            to={`/orders/${order.id}`}
                            className="hd-unified-btn hd-unified-btn-secondary hd-p-2"
                            title="View order"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <button
                            className="hd-unified-btn hd-unified-btn-secondary hd-p-2"
                            title="More actions"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="hd-p-12 hd-text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 hd-bg-secondary hd-rounded-full hd-m-4">
                <Package className="h-8 w-8 hd-text-secondary" />
              </div>
              <h3 className="hd-heading-5 hd-m-2">No orders found</h3>
              <p className="hd-body-small hd-m-6">
                {searchQuery || statusFilter !== 'all' || dateFilter !== 'all'
                  ? 'Try adjusting your filters to see more orders.'
                  : 'Get started by creating your first order.'}
              </p>
              <Link
                to="/orders/new"
                className="hd-unified-btn hd-unified-btn-primary"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Order
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderList;
                
