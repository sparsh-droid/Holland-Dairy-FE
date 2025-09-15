import React, { useState, useEffect } from 'react';
import { Truck, Package, AlertTriangle, Search, Filter, RefreshCw, Plus, Minus, BarChart3, MapPin, Calendar } from 'lucide-react';
import { StockItem, StockLocation } from '@/types';
import { getVanStock, mockStockLocations, updateStock } from '@/mock/inventory';

const VanStock: React.FC = () => {
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [selectedVan, setSelectedVan] = useState<string>('VAN001');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'low' | 'out'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const vanLocations = mockStockLocations.filter(loc => loc.type === 'van');

  useEffect(() => {
    loadVanStock();
  }, [selectedVan]);

  const loadVanStock = async () => {
    setIsLoading(true);
    try {
      const stock = await getVanStock(selectedVan);
      setStockItems(stock);
    } catch (error) {
      console.error('Failed to load van stock:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStockUpdate = async (stockId: string, newQuantity: number) => {
    if (newQuantity < 0) return;
    
    setIsUpdating(stockId);
    try {
      const updatedStock = await updateStock(stockId, newQuantity);
      setStockItems(items => 
        items.map(item => 
          item.id === stockId 
            ? { ...item, quantity: updatedStock.quantity, availableQuantity: updatedStock.availableQuantity }
            : item
        )
      );
    } catch (error) {
      console.error('Failed to update stock:', error);
      alert('Failed to update stock. Please try again.');
    } finally {
      setIsUpdating(null);
    }
  };

  const filteredItems = stockItems.filter(item => {
    const matchesSearch = item.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.product.code.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'low' && item.availableQuantity <= 10) ||
                         (filterStatus === 'out' && item.availableQuantity === 0);
    
    return matchesSearch && matchesFilter;
  });

  const getStockStatus = (item: StockItem) => {
    if (item.availableQuantity === 0) return { status: 'out', color: 'bg-red-100 text-red-800', label: 'Out of Stock' };
    if (item.availableQuantity <= 10) return { status: 'low', color: 'bg-yellow-100 text-yellow-800', label: 'Low Stock' };
    return { status: 'good', color: 'bg-green-100 text-green-800', label: 'In Stock' };
  };

  const getTotalValue = () => {
    return filteredItems.reduce((total, item) => total + (item.quantity * item.product.basePrice), 0);
  };

  const getStockSummary = () => {
    const total = stockItems.length;
    const lowStock = stockItems.filter(item => item.availableQuantity <= 10 && item.availableQuantity > 0).length;
    const outOfStock = stockItems.filter(item => item.availableQuantity === 0).length;
    const inStock = total - lowStock - outOfStock;
    
    return { total, inStock, lowStock, outOfStock };
  };

  const summary = getStockSummary();

  return (
    <div className="hd-page-bg">
      <div className="hd-container">
        {/* Unified Header Section */}
        <div className="hd-page-header">
          <div className="hd-page-header-content">
            <div className="hd-page-header-info">
              <div className="hd-page-header-icon">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="hd-page-title">Van Stock Management</h1>
                <p className="hd-page-subtitle">Monitor and manage mobile inventory levels</p>
              </div>
            </div>
            <button
              onClick={loadVanStock}
              disabled={isLoading}
              className="hd-unified-btn hd-unified-btn-secondary"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Unified Statistics Cards */}
        <div className="hd-unified-kpi-grid">
          <div className="hd-unified-kpi-card inventory">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <Package className="force-icon-md" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Total Items</h3>
                <p className="hd-unified-kpi-value">{summary.total}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card completed">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <BarChart3 className="force-icon-md" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">In Stock</h3>
                <p className="hd-unified-kpi-value">{summary.inStock}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card pending">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <AlertTriangle className="force-icon-md" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Low Stock</h3>
                <p className="hd-unified-kpi-value">{summary.lowStock}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card failed">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <AlertTriangle className="force-icon-md" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Out of Stock</h3>
                <p className="hd-unified-kpi-value">{summary.outOfStock}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Van Selection */}
        <div className="hd-unified-card hd-m-8">
          <div className="hd-unified-card-header">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-gray-600 dark:text-gray-400 mr-2" />
              <h2 className="hd-unified-card-title">Select Van</h2>
            </div>
          </div>
          <div className="hd-unified-card-content">
            <div className="hd-grid hd-grid-cols-1 md:hd-grid-cols-2 lg:hd-grid-cols-3 hd-gap-4">
              {vanLocations.map((van) => (
                <button
                  key={van.id}
                  onClick={() => setSelectedVan(van.id)}
                  className={`hd-unified-btn hd-p-4 hd-text-left hd-rounded-xl hd-border-2 hd-transition-all ${
                    selectedVan === van.id
                      ? 'hd-border-primary-500 hd-bg-primary-50 dark:hd-bg-primary-900/20 hd-text-primary-700 dark:hd-text-primary-300'
                      : 'hd-border-gray-200 dark:hd-border-gray-700 hd-bg-primary hover:hd-bg-gray-50 dark:hover:hd-bg-gray-700'
                  }`}
                >
                  <div className="hd-flex hd-items-center">
                    <div className={`hd-unified-kpi-icon w-10 h-10 mr-3 ${
                      selectedVan === van.id
                        ? 'hd-bg-primary-500 hd-text-white'
                        : 'hd-bg-gray-100 dark:hd-bg-gray-700 hd-text-gray-600 dark:hd-text-gray-400'
                    }`}>
                      <Truck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="hd-font-semibold hd-text-sm">{van.name}</div>
                      <div className="hd-text-xs hd-text-secondary">{van.code}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Unified Search Section */}
        <div className="hd-unified-filters">
          <div className="hd-unified-filters-grid">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
              </div>
              <input
                type="text"
                placeholder="Search products by name or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="hd-unified-form-input pl-12"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="hd-unified-form-input"
            >
              <option value="all">All Items</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>
            
            <button className="hd-unified-btn hd-unified-btn-secondary">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>

        {/* Unified Stock Items Display */}
        <div className="hd-unified-card">
          <div className="hd-unified-card-header">
            <div className="flex items-center justify-between">
              <h2 className="hd-unified-card-title">Stock Items</h2>
              <div className="hd-body-small">
                Total Value: <span className="hd-font-bold hd-text-success">ETB {getTotalValue().toLocaleString()}</span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="hd-p-12 hd-text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 hd-bg-secondary hd-rounded-full hd-m-4">
                <RefreshCw className="h-8 w-8 hd-text-secondary animate-spin" />
              </div>
              <h3 className="hd-heading-5 hd-m-2">Loading stock items...</h3>
              <p className="hd-body-small">Please wait while we fetch the latest van inventory data.</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="hd-p-12 hd-text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 hd-bg-secondary hd-rounded-full hd-m-4">
                <Package className="h-8 w-8 hd-text-secondary" />
              </div>
              <h3 className="hd-heading-5 hd-m-2">No stock items found</h3>
              <p className="hd-body-small">
                {searchTerm || filterStatus !== 'all'
                  ? 'Try adjusting your search or filter criteria.'
                  : 'No inventory items are currently available in this van.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
              {filteredItems.map((item) => {
                const stockStatus = getStockStatus(item);
                const isExpiringSoon = item.expiryDate &&
                  new Date(item.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
                
                return (
                  <div key={item.id} className="hd-p-6 hover:hd-bg-secondary hd-transition-all">
                    <div className="hd-flex hd-items-center hd-justify-between">
                      <div className="hd-flex hd-items-center hd-gap-4">
                        <div className="hd-unified-kpi-icon w-12 h-12">
                          <Package className="force-icon-base" />
                        </div>
                        <div>
                          <h3 className="hd-heading-6">{item.product.name}</h3>
                          <p className="hd-body-small font-mono">{item.product.code}</p>
                          {item.batchNumber && (
                            <p className="hd-caption hd-m-1">
                              Batch: {item.batchNumber}
                              {item.expiryDate && (
                                <span className={`ml-2 ${isExpiringSoon ? 'hd-text-danger hd-font-semibold' : ''}`}>
                                  | Exp: {new Date(item.expiryDate).toLocaleDateString()}
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="hd-flex hd-items-center hd-gap-6">
                        {/* Quantity Controls */}
                        <div className="hd-flex hd-items-center hd-gap-2">
                          <button
                            onClick={() => handleStockUpdate(item.id, item.quantity - 1)}
                            disabled={isUpdating === item.id || item.quantity <= 0}
                            className="hd-unified-btn w-8 h-8 hd-rounded-lg hd-bg-danger-50 hover:hd-bg-danger-100 hd-text-danger disabled:opacity-50 hd-transition-all"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="hd-heading-5 w-12 hd-text-center">
                            {isUpdating === item.id ? '...' : item.quantity}
                          </span>
                          <button
                            onClick={() => handleStockUpdate(item.id, item.quantity + 1)}
                            disabled={isUpdating === item.id}
                            className="hd-unified-btn w-8 h-8 hd-rounded-lg hd-bg-success-50 hover:hd-bg-success-100 hd-text-success disabled:opacity-50 hd-transition-all"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Stock Info */}
                        <div className="hd-text-right">
                          <div className="hd-body-small">
                            Available: <span className="hd-font-semibold hd-text-primary">{item.availableQuantity}</span>
                          </div>
                          <div className="hd-body-small">
                            Reserved: <span className="hd-font-semibold">{item.reservedQuantity}</span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="hd-flex hd-flex-col hd-items-end hd-gap-1">
                          <span className={`hd-unified-badge ${
                            stockStatus.status === 'out' ? 'hd-unified-badge-error' :
                            stockStatus.status === 'low' ? 'hd-unified-badge-warning' :
                            'hd-unified-badge-success'
                          }`}>
                            {stockStatus.label}
                          </span>
                          {isExpiringSoon && (
                            <span className="hd-unified-badge hd-unified-badge-warning">
                              Expiring Soon
                            </span>
                          )}
                        </div>

                        {/* Value */}
                        <div className="hd-text-right">
                          <div className="hd-heading-5 hd-text-success">
                            ETB {(item.quantity * item.product.basePrice).toLocaleString()}
                          </div>
                          <div className="hd-caption">
                            {new Date(item.lastUpdated).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VanStock;