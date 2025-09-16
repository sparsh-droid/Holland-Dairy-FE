import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  Search, 
  Plus, 
  Filter, 
  Eye, 
  MoreHorizontal,
  RotateCcw,
  DollarSign,
  Calendar,
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Package,
  TrendingDown,
  FileText,
  Download,
  BarChart3
} from 'lucide-react';
import { getReturns, getReturnSummary } from '@/mock/returns';
import { Return, ReturnSummary } from '@/types';
import { cn } from '@/lib/utils';
import '../../styles/returns-management.css';

const ReturnsList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [reasonFilter, setReasonFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [showAnalytics, setShowAnalytics] = useState(false);

  const { data: returns, isLoading } = useQuery({
    queryKey: ['returns'],
    queryFn: getReturns,
  });

  const { data: summary } = useQuery<ReturnSummary>({
    queryKey: ['return-summary'],
    queryFn: getReturnSummary,
  });

  const filteredReturns = useMemo(() => {
    if (!returns) return [];
    
    return returns.filter(returnItem => {
      const matchesSearch = returnItem.returnNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           returnItem.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || returnItem.status === statusFilter;
      const matchesReason = reasonFilter === 'all' || returnItem.reason === reasonFilter;
      
      let matchesDate = true;
      if (dateFilter !== 'all') {
        const returnDate = new Date(returnItem.returnDate);
        const today = new Date();
        const daysDiff = Math.floor((today.getTime() - returnDate.getTime()) / (1000 * 60 * 60 * 24));
        
        switch (dateFilter) {
          case 'today':
            matchesDate = daysDiff === 0;
            break;
          case 'week':
            matchesDate = daysDiff <= 7;
            break;
          case 'month':
            matchesDate = daysDiff <= 30;
            break;
        }
      }
      
      return matchesSearch && matchesStatus && matchesReason && matchesDate;
    });
  }, [returns, searchQuery, statusFilter, reasonFilter, dateFilter]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'returns-status-badge approved';
      case 'pending': return 'returns-status-badge pending';
      case 'rejected': return 'returns-status-badge rejected';
      case 'processed': return 'returns-status-badge processed';
      default: return 'returns-status-badge';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-3 w-3" />;
      case 'pending': return <Clock className="h-3 w-3" />;
      case 'rejected': return <XCircle className="h-3 w-3" />;
      case 'processed': return <Package className="h-3 w-3" />;
      default: return <AlertCircle className="h-3 w-3" />;
    }
  };

  const getReasonColor = (reason: string) => {
    const baseClass = 'returns-reason-tag';
    switch (reason) {
      case 'damaged': return `${baseClass} damaged`;
      case 'expired': return `${baseClass} expired`;
      case 'wrong_product': return `${baseClass} wrong-product`;
      case 'quality_issue': return `${baseClass} quality-issue`;
      case 'excess_stock': return `${baseClass} excess-stock`;
      default: return baseClass;
    }
  };

  const formatReason = (reason: string) => {
    return reason.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (isLoading) {
    return (
      <div className="returns-container">
        <div className="max-w-7xl mx-auto p-6">
          <div className="returns-loading">
            <div className="returns-loading-spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="returns-container">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Enhanced Header */}
        <div className="returns-header">
          <div className="returns-header-content">
            <div className="returns-icon">
              <RotateCcw className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="returns-title">Returns Management</h1>
              <p className="returns-subtitle">Track and manage product returns and credit notes</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAnalytics(!showAnalytics)}
              className="returns-btn-secondary"
            >
              <BarChart3 className="h-4 w-4" />
              Analytics
            </button>
            <Link
              to="/returns/new"
              className="returns-btn-primary"
            >
              <Plus className="h-4 w-4" />
              New Return
            </Link>
          </div>
        </div>

        {/* Enhanced Summary Cards */}
        {summary && (
          <div className="returns-kpi-grid">
            <div className="returns-kpi-card total returns-animate-in">
              <div className="returns-kpi-content">
                <div className="returns-kpi-icon" style={{background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'}}>
                  <RotateCcw className="h-7 w-7 text-white" />
                </div>
                <div className="returns-kpi-info">
                  <h3>Total Returns</h3>
                  <p>{summary.totalReturns}</p>
                </div>
              </div>
            </div>

            <div className="returns-kpi-card pending returns-animate-in">
              <div className="returns-kpi-content">
                <div className="returns-kpi-icon" style={{background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'}}>
                  <Clock className="h-7 w-7 text-white" />
                </div>
                <div className="returns-kpi-info">
                  <h3>Pending Approval</h3>
                  <p>{summary.pendingReturns}</p>
                </div>
              </div>
            </div>

            <div className="returns-kpi-card approved returns-animate-in">
              <div className="returns-kpi-content">
                <div className="returns-kpi-icon" style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}}>
                  <CheckCircle className="h-7 w-7 text-white" />
                </div>
                <div className="returns-kpi-info">
                  <h3>Approved</h3>
                  <p>{summary.approvedReturns}</p>
                </div>
              </div>
            </div>

            <div className="returns-kpi-card value returns-animate-in">
              <div className="returns-kpi-content">
                <div className="returns-kpi-icon" style={{background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)'}}>
                  <DollarSign className="h-7 w-7 text-white" />
                </div>
                <div className="returns-kpi-info">
                  <h3>Return Value</h3>
                  <p>ETB {summary.totalReturnValue?.toLocaleString() || 0}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Analytics Panel */}
        {showAnalytics && summary && (
          <div className="returns-card returns-animate-in">
            <div className="returns-card-header">
              <h2 className="returns-card-title">
                <BarChart3 className="h-5 w-5" />
                Return Analytics
              </h2>
            </div>
            <div className="returns-card-content">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Return Reasons Breakdown</h3>
                  <div className="space-y-3">
                    {Object.entries(summary.reasonBreakdown || {}).map(([reason, count]) => (
                      <div key={reason} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className={getReasonColor(reason)}>
                          {formatReason(reason)}
                        </span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{count as number} returns</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Key Metrics</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Return Rate</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{summary.returnRate}%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Pending Value</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        ETB {summary.pendingValue?.toLocaleString() || 0}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Avg Return Value</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        ETB {summary.totalReturns > 0 ? Math.round(summary.totalReturnValue / summary.totalReturns).toLocaleString() : 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Filters */}
        <div className="returns-card">
          <div className="returns-card-content">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="returns-search-input">
                <Search className="returns-search-icon h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search returns..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="returns-form-input"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="returns-form-input"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="processed">Processed</option>
              </select>
              
              <select
                value={reasonFilter}
                onChange={(e) => setReasonFilter(e.target.value)}
                className="returns-form-input"
              >
                <option value="all">All Reasons</option>
                <option value="damaged">Damaged</option>
                <option value="expired">Expired</option>
                <option value="wrong_product">Wrong Product</option>
                <option value="quality_issue">Quality Issue</option>
                <option value="excess_stock">Excess Stock</option>
                <option value="other">Other</option>
              </select>
              
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="returns-form-input"
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
              
              <button className="returns-btn-secondary">
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Returns Table */}
        <div className="returns-card">
          <div className="returns-card-header">
            <h2 className="returns-card-title">
              <RotateCcw className="h-5 w-5" />
              Returns ({filteredReturns?.length || 0})
            </h2>
          </div>
          
          {filteredReturns && filteredReturns.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="returns-table text-sm">
                <thead>
                  <tr>
                    <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Return Details</th>
                    <th className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Customer</th>
                    <th className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Reason</th>
                    <th className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Amount</th>
                    <th className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Date</th>
                    <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Status</th>
                    <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReturns.map((returnItem) => (
                    <tr key={returnItem.id} className="text-sm">
                      <td className="px-3 sm:px-4 md:px-6 py-3">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                            <RotateCcw className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-900 dark:text-white">
                              {returnItem.returnNumber}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {returnItem.items.length} item{returnItem.items.length !== 1 ? 's' : ''}
                            </div>
                            {returnItem.creditNoteNumber && (
                              <div className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded mt-1 inline-block">
                                CN: {returnItem.creditNoteNumber}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="flex items-center space-x-3">
                          <div className="returns-customer-avatar">
                            <User className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-900 dark:text-white">
                              {returnItem.customer.name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded mt-1 inline-block">
                              {returnItem.customer.code}
                            </div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <span className={getReasonColor(returnItem.reason)}>
                          {formatReason(returnItem.reason)}
                        </span>
                      </td>
                      
                      <td className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="text-sm font-bold text-gray-900 dark:text-white">
                          ETB {returnItem.totalAmount.toLocaleString()}
                        </div>
                      </td>
                      
                      <td className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                            <Calendar className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {new Date(returnItem.returnDate).toLocaleDateString()}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(returnItem.returnDate).toLocaleTimeString([], { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-3 sm:px-4 md:px-6 py-3">
                        <span className={getStatusColor(returnItem.status)}>
                          {getStatusIcon(returnItem.status)}
                          {returnItem.status.toUpperCase()}
                        </span>
                      </td>
                      
                      <td className="px-3 sm:px-4 md:px-6 py-3">
                        <div className="flex items-center space-x-2 flex-wrap sm:flex-nowrap">
                          <Link
                            to={`/returns/${returnItem.id}`}
                            className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200"
                            title="View return details"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          {returnItem.creditNoteNumber && (
                            <button
                              className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
                              title="View credit note"
                            >
                              <FileText className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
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
            <div className="text-center py-16">
              <div className="returns-summary-empty-icon mx-auto mb-4">
                <RotateCcw className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No returns found</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
                {searchQuery || statusFilter !== 'all' || reasonFilter !== 'all' || dateFilter !== 'all'
                  ? 'Try adjusting your filters to see more returns.'
                  : 'Get started by processing your first return.'}
              </p>
              <Link
                to="/returns/new"
                className="returns-btn-primary"
              >
                <Plus className="h-4 w-4" />
                New Return
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReturnsList;
