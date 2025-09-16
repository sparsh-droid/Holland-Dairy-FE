import React, { useState, useEffect } from 'react';
import { Warehouse, Package, AlertTriangle, Search, Filter, RefreshCw, TrendingUp, TrendingDown, Download, BarChart3, Archive } from 'lucide-react';
import { StockItem } from '@/types';
import { getDepotStock } from '@/mock/inventory';

const DepotStock: React.FC = () => {
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'low' | 'out' | 'expiring'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'quantity' | 'value' | 'expiry'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDepotStock();
  }, []);

  const loadDepotStock = async () => {
    setIsLoading(true);
    try {
      const stock = await getDepotStock();
      setStockItems(stock);
    } catch (error) {
      console.error('Failed to load depot stock:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAndSortedItems = stockItems
    .filter(item => {
      const matchesSearch = item.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.product.code.toLowerCase().includes(searchTerm.toLowerCase());
      
      const isExpiringSoon = item.expiryDate && 
        new Date(item.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      
      const matchesFilter = filterStatus === 'all' ||
                           (filterStatus === 'low' && item.availableQuantity <= 50) ||
                           (filterStatus === 'out' && item.availableQuantity === 0) ||
                           (filterStatus === 'expiring' && isExpiringSoon);
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.product.name;
          bValue = b.product.name;
          break;
        case 'quantity':
          aValue = a.availableQuantity;
          bValue = b.availableQuantity;
          break;
        case 'value':
          aValue = a.quantity * a.product.basePrice;
          bValue = b.quantity * b.product.basePrice;
          break;
        case 'expiry':
          aValue = a.expiryDate ? new Date(a.expiryDate).getTime() : Infinity;
          bValue = b.expiryDate ? new Date(b.expiryDate).getTime() : Infinity;
          break;
        default:
          aValue = a.product.name;
          bValue = b.product.name;
      }
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      
      return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number);
    });

  const getStockStatus = (item: StockItem) => {
    if (item.availableQuantity === 0) return { status: 'out', color: 'bg-red-100 text-red-800', label: 'Out of Stock' };
    if (item.availableQuantity <= 50) return { status: 'low', color: 'bg-yellow-100 text-yellow-800', label: 'Low Stock' };
    return { status: 'good', color: 'bg-green-100 text-green-800', label: 'In Stock' };
  };

  const getStockSummary = () => {
    const total = stockItems.length;
    const totalValue = stockItems.reduce((sum, item) => sum + (item.quantity * item.product.basePrice), 0);
    const lowStock = stockItems.filter(item => item.availableQuantity <= 50 && item.availableQuantity > 0).length;
    const outOfStock = stockItems.filter(item => item.availableQuantity === 0).length;
    const expiringSoon = stockItems.filter(item => 
      item.expiryDate && new Date(item.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    ).length;
    
    return { total, totalValue, lowStock, outOfStock, expiringSoon };
  };

  const handleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const exportToCSV = () => {
    const headers = ['Product Code', 'Product Name', 'Category', 'Batch Number', 'Expiry Date', 'Total Quantity', 'Reserved', 'Available', 'Unit Price', 'Total Value'];
    const csvData = filteredAndSortedItems.map(item => [
      item.product.code,
      item.product.name,
      item.product.category.name,
      item.batchNumber || '',
      item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : '',
      item.quantity,
      item.reservedQuantity,
      item.availableQuantity,
      item.product.basePrice,
      item.quantity * item.product.basePrice
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `depot-stock-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const summary = getStockSummary();

  return (
    <div className="page-container">
      {/* Enhanced Header Section */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-title-section">
            <div className="page-icon">
              <Warehouse className="h-8 w-8" />
            </div>
            <div>
              <h1 className="page-title">Depot Stock Management</h1>
              <p className="page-subtitle">Monitor and manage depot inventory levels</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={exportToCSV}
              className="btn-secondary group"
            >
              <Download className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
              Export CSV
            </button>
            <button
              onClick={loadDepotStock}
              disabled={isLoading}
              className="btn-primary-gradient"
            >
              <RefreshCw className={`h-5 w-5 mr-2 ${isLoading ? 'animate-spin' : 'group-hover:scale-110 transition-transform duration-200'}`} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="stats-card">
          <div className="stats-card-content">
            <div className="stats-icon bg-gradient-to-br from-blue-500 to-blue-600">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div className="stats-info">
              <p className="stats-label">Total Items</p>
              <p className="stats-value">{summary.total.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-card-content">
            <div className="stats-icon bg-gradient-to-br from-green-500 to-emerald-600">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div className="stats-info">
              <p className="stats-label">Total Value</p>
              <p className="stats-value">ETB {summary.totalValue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-card-content">
            <div className="stats-icon bg-gradient-to-br from-yellow-500 to-orange-600">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div className="stats-info">
              <p className="stats-label">Low Stock</p>
              <p className="stats-value">{summary.lowStock.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-card-content">
            <div className="stats-icon bg-gradient-to-br from-red-500 to-rose-600">
              <TrendingDown className="h-6 w-6 text-white" />
            </div>
            <div className="stats-info">
              <p className="stats-label">Out of Stock</p>
              <p className="stats-value">{summary.outOfStock.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-card-content">
            <div className="stats-icon bg-gradient-to-br from-orange-500 to-orange-600">
              <Archive className="h-6 w-6 text-white" />
            </div>
            <div className="stats-info">
              <p className="stats-label">Expiring Soon</p>
              <p className="stats-value">{summary.expiringSoon.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Filters and Search */}
      <div className="card mb-8">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 form-group">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products by name or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-12"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="form-group">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="form-select"
                >
                  <option value="all">All Items</option>
                  <option value="low">Low Stock</option>
                  <option value="out">Out of Stock</option>
                  <option value="expiring">Expiring Soon</option>
                </select>
              </div>
              
              <div className="form-group">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="form-select"
                >
                  <option value="name">Sort by Name</option>
                  <option value="quantity">Sort by Quantity</option>
                  <option value="value">Sort by Value</option>
                  <option value="expiry">Sort by Expiry</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stock Items Table */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="card-title">Depot Stock Items</h2>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredAndSortedItems.length} of {stockItems.length} items
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="empty-state">
            <div className="empty-state-icon animate-spin">
              <RefreshCw className="h-16 w-16" />
            </div>
            <h3 className="empty-state-title">Loading depot stock...</h3>
            <p className="empty-state-description">Please wait while we fetch the latest inventory data.</p>
          </div>
        ) : filteredAndSortedItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Package className="h-16 w-16" />
            </div>
            <h3 className="empty-state-title">No stock items found</h3>
            <p className="empty-state-description">
              {searchTerm || filterStatus !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'No inventory items are currently available in the depot.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table text-sm">
              <thead>
                <tr>
                  <th
                    className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-2">
                      Product
                      {sortBy === 'name' && (
                        sortOrder === 'asc' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                  <th className="hidden md:table-cell">Category</th>
                  <th className="hidden lg:table-cell">Batch/Expiry</th>
                  <th
                    className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                    onClick={() => handleSort('quantity')}
                  >
                    <div className="flex items-center gap-2">
                      Total Qty
                      {sortBy === 'quantity' && (
                        sortOrder === 'asc' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                  <th className="hidden md:table-cell">Reserved</th>
                  <th>Available</th>
                  <th>Status</th>
                  <th
                    className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                    onClick={() => handleSort('value')}
                  >
                    <div className="flex items-center gap-2">
                      Value
                      {sortBy === 'value' && (
                        sortOrder === 'asc' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedItems.map((item) => {
                  const stockStatus = getStockStatus(item);
                  const isExpiringSoon = item.expiryDate &&
                    new Date(item.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
                  
                  return (
                    <tr key={item.id} className="data-table-row group">
                      <td>
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-3 sm:mr-4 group-hover:shadow-lg transition-all duration-300">
                            <Package className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                              {item.product.name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded mt-1 inline-block">
                              {item.product.code}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell">
                        <span className="inline-flex items-center px-3 py-1.5 text-xs font-bold bg-gradient-to-r from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 text-purple-800 dark:text-purple-300 rounded-full">
                          {item.product.category.name}
                        </span>
                      </td>
                      <td className="hidden lg:table-cell">
                        <div className="space-y-1">
                          {item.batchNumber && (
                            <div className="text-sm font-semibold text-gray-900 dark:text-white">
                              Batch: {item.batchNumber}
                            </div>
                          )}
                          {item.expiryDate && (
                            <div className={`text-xs font-medium ${isExpiringSoon ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                              Exp: {new Date(item.expiryDate).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">
                          {item.quantity.toLocaleString()}
                        </div>
                      </td>
                      <td className="hidden md:table-cell">
                        <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {item.reservedQuantity.toLocaleString()}
                        </div>
                      </td>
                      <td>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">
                          {item.availableQuantity.toLocaleString()}
                        </div>
                      </td>
                      <td>
                        <div className="space-y-2">
                          <span className={`inline-flex items-center px-3 py-1.5 text-xs font-bold rounded-full shadow-sm ${
                            stockStatus.status === 'out'
                              ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-red-200 dark:shadow-red-900/30'
                              : stockStatus.status === 'low'
                              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-200 dark:shadow-yellow-900/30'
                              : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-200 dark:shadow-green-900/30'
                          }`}>
                            <div className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
                            {stockStatus.label.toUpperCase()}
                          </span>
                          {isExpiringSoon && (
                            <div>
                              <span className="inline-flex items-center px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-sm shadow-orange-200 dark:shadow-orange-900/30">
                                <div className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
                                EXPIRING SOON
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="hidden md:table-cell">
                        <div>
                          <div className="text-sm font-bold text-green-600 dark:text-green-400">
                            ETB {(item.quantity * item.product.basePrice).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            @ ETB {item.product.basePrice.toFixed(2)}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DepotStock;
