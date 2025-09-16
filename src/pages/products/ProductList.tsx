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
  Package,
  DollarSign,
  Tag,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Grid,
  List,
  TrendingUp,
  Download,
  Layers,
  BarChart3
} from 'lucide-react';
import { getProducts, mockCategories } from '@/mock/products';
import { Product } from '@/types';

const ProductList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const filteredProducts = products?.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category.id === categoryFilter;
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-200 dark:shadow-green-900/30';
      case 'inactive': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-gray-200 dark:shadow-gray-900/30';
      case 'discontinued': return 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-red-200 dark:shadow-red-900/30';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-gray-200 dark:shadow-gray-900/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'inactive': return <AlertTriangle className="h-4 w-4" />;
      case 'discontinued': return <AlertTriangle className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="page-container">
        <div className="page-header">
          <div className="page-header-content">
            <div className="page-title-section">
              <div className="page-icon animate-pulse bg-gray-300"></div>
              <div>
                <div className="h-8 bg-gray-300 rounded-lg w-48 animate-pulse"></div>
                <div className="h-4 bg-gray-300 rounded-lg w-64 mt-2 animate-pulse"></div>
              </div>
            </div>
            <div className="h-12 bg-gray-300 rounded-xl w-32 animate-pulse"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-20 bg-gray-300 rounded-lg"></div>
            </div>
          ))}
        </div>
        
        <div className="card">
          <div className="p-6 space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-300 rounded-lg animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const renderGridView = () => (
    <div className="hd-grid hd-grid-cols-1 md:hd-grid-cols-2 lg:hd-grid-cols-3 xl:hd-grid-cols-4 hd-gap-6">
      {filteredProducts?.map((product) => (
        <div key={product.id} className="hd-unified-card hd-hover-lift hd-transition-all">
          <div className="hd-unified-card-content">
            <div className="hd-flex hd-items-start hd-justify-between hd-m-4">
              <div className="hd-flex-1">
                <h3 className="hd-heading-6 hd-m-2 group-hover:hd-text-primary hd-transition-all">
                  {product.name}
                </h3>
                <div className="inline-flex items-center hd-p-2 hd-bg-secondary hd-rounded-full">
                  <span className="hd-caption hd-font-bold font-mono">
                    {product.code}
                  </span>
                </div>
              </div>
              <span className={`hd-unified-badge ${
                product.status === 'active' ? 'hd-unified-badge-success' :
                product.status === 'inactive' ? 'hd-unified-badge-neutral' :
                'hd-unified-badge-error'
              }`}>
                {getStatusIcon(product.status)}
                {product.status.toUpperCase()}
              </span>
            </div>
            
            <div className="hd-gap-4">
              <div className="hd-flex hd-items-center">
                <div className="hd-unified-kpi-icon w-10 h-10 mr-3">
                  <Tag className="h-5 w-5" />
                </div>
                <span className="hd-body hd-font-semibold">{product.category.name}</span>
              </div>
              
              <div className="hd-flex hd-items-center">
                <div className="hd-unified-kpi-icon w-10 h-10 mr-3">
                  <Package className="h-5 w-5" />
                </div>
                <span className="hd-body hd-font-semibold">per {product.unit}</span>
              </div>
              
              <div className="hd-flex hd-items-center">
                <div className="hd-unified-kpi-icon w-10 h-10 mr-3">
                  <DollarSign className="h-5 w-5" />
                </div>
                <span className="hd-heading-5 hd-text-success">
                  ETB {product.basePrice.toFixed(2)}
                </span>
              </div>
              
              {product.description && (
                <p className="hd-body-small line-clamp-2 hd-bg-secondary hd-p-3 hd-rounded-lg">
                  {product.description}
                </p>
              )}
              
              <div className="hd-flex hd-items-center hd-caption hd-bg-secondary hd-p-2 hd-rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Updated {new Date(product.updatedAt).toLocaleDateString()}
              </div>
            </div>
            
            <div className="hd-flex hd-gap-3 hd-m-6 hd-p-4 hd-border-t">
              <Link
                to={`/products/${product.id}`}
                className="hd-flex-1 hd-unified-btn hd-unified-btn-secondary"
              >
                <Eye className="h-4 w-4 mr-2" />
                View
              </Link>
              <Link
                to={`/products/${product.id}/edit`}
                className="hd-flex-1 hd-unified-btn hd-unified-btn-primary"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderListView = () => (
    <div className="overflow-x-auto">
      <table className="hd-unified-table text-sm">
        <thead>
          <tr>
            <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Product</th>
            <th className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Category</th>
            <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Price</th>
            <th className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">Unit</th>
            <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Status</th>
            <th className="hidden xl:table-cell px-3 sm:px-4 md:px-6 py-3 text-left">VAT Rate</th>
            <th className="px-3 sm:px-4 md:px-6 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts?.map((product) => (
            <tr key={product.id} className="group hd-transition-all text-sm">
              <td className="px-3 sm:px-4 md:px-6 py-3">
                <div className="hd-flex hd-items-center">
                  <div className="hd-unified-kpi-icon w-10 h-10 sm:w-12 sm:h-12 mr-3 sm:mr-4 group-hover:hd-shadow-lg hd-transition-all">
                    <Package className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <div className="hd-body hd-font-bold group-hover:hd-text-primary hd-transition-all">
                      {product.name}
                    </div>
                    <div className="hd-caption font-mono hd-bg-secondary hd-p-1 hd-rounded hd-m-1 inline-block">
                      {product.code}
                    </div>
                  </div>
                </div>
              </td>
              
              <td className="hidden md:table-cell px-3 sm:px-4 md:px-6 py-3">
                <span className="hd-unified-badge hd-unified-badge-info">
                  {product.category.name}
                </span>
              </td>
              
              <td className="px-3 sm:px-4 md:px-6 py-3">
                <div className="hd-body hd-font-bold hd-text-success">
                  ETB {product.basePrice.toFixed(2)}
                </div>
              </td>
              
              <td className="hidden lg:table-cell px-3 sm:px-4 md:px-6 py-3">
                <div className="hd-body hd-font-semibold">
                  {product.unit}
                </div>
              </td>
              
              <td className="px-3 sm:px-4 md:px-6 py-3">
                <span className={`hd-unified-badge ${
                  product.status === 'active' ? 'hd-unified-badge-success' :
                  product.status === 'inactive' ? 'hd-unified-badge-neutral' :
                  'hd-unified-badge-error'
                }`}>
                  {getStatusIcon(product.status)}
                  {product.status.toUpperCase()}
                </span>
              </td>
              
              <td className="hidden xl:table-cell px-3 sm:px-4 md:px-6 py-3">
                <div className="hd-body hd-font-bold">
                  {product.vatRate}%
                </div>
              </td>
              
              <td className="px-3 sm:px-4 md:px-6 py-3">
                <div className="hd-flex hd-items-center hd-gap-2 hd-flex-wrap sm:hd-flex-nowrap">
                  <Link
                    to={`/products/${product.id}`}
                    className="hd-unified-btn hd-unified-btn-secondary hd-p-2"
                    title="View product"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/products/${product.id}/edit`}
                    className="hd-unified-btn hd-unified-btn-secondary hd-p-2"
                    title="Edit product"
                  >
                    <Edit className="h-4 w-4" />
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
  );

  return (
    <div className="hd-page-bg">
      {/* Unified Header Section */}
      <div className="hd-page-header">
        <div className="hd-container">
          <div className="hd-page-header-content">
            <div className="hd-page-header-info">
              <div className="hd-page-header-icon">
                <Layers className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="hd-page-title">Product Catalog</h1>
                <p className="hd-page-subtitle">Manage your product catalog and pricing</p>
              </div>
            </div>
            <div className="hd-flex hd-items-center hd-gap-3">
              <button className="hd-unified-btn hd-unified-btn-secondary">
                <Download className="h-5 w-5 mr-2" />
                Export
              </button>
              <Link to="/products/new" className="hd-unified-btn hd-unified-btn-primary">
                <Plus className="h-5 w-5 mr-2" />
                Add Product
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="hd-container">

        {/* Unified Filters */}
        <div className="hd-unified-filters">
          <div className="hd-unified-filters-grid">
            <div className="relative group md:col-span-2">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
              </div>
              <input
                type="text"
                placeholder="Search products by name, code, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hd-unified-form-input pl-12"
              />
            </div>
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="hd-unified-form-input"
            >
              <option value="all">All Categories</option>
              {mockCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="hd-unified-form-input"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="discontinued">Discontinued</option>
            </select>
            
            <div className="hd-flex hd-items-center hd-justify-center hd-gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`hd-unified-btn hd-p-3 hd-rounded-xl hd-transition-all ${
                  viewMode === 'grid'
                    ? 'hd-unified-btn-primary'
                    : 'hd-unified-btn-secondary'
                }`}
                title="Grid view"
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`hd-unified-btn hd-p-3 hd-rounded-xl hd-transition-all ${
                  viewMode === 'list'
                    ? 'hd-unified-btn-primary'
                    : 'hd-unified-btn-secondary'
                }`}
                title="List view"
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Unified Summary Cards */}
        <div className="hd-unified-kpi-grid">
          <div className="hd-unified-kpi-card inventory">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <Package className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Total Products</h3>
                <p className="hd-unified-kpi-value">{products?.length || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card completed">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <CheckCircle className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Active Products</h3>
                <p className="hd-unified-kpi-value">
                  {products?.filter(p => p.status === 'active').length || 0}
                </p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card pending">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <Tag className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Categories</h3>
                <p className="hd-unified-kpi-value">{mockCategories.length}</p>
              </div>
            </div>
          </div>
          
          <div className="hd-unified-kpi-card revenue">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <BarChart3 className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Avg. Price</h3>
                <p className="hd-unified-kpi-value">
                  ETB {products ? (products.reduce((sum, p) => sum + p.basePrice, 0) / products.length).toFixed(0) : 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Products Display */}
        <div className="hd-unified-card">
          <div className="hd-unified-card-header">
            <div className="hd-flex hd-items-center hd-justify-between">
              <h2 className="hd-unified-card-title">
                Products ({filteredProducts?.length || 0})
              </h2>
            </div>
          </div>
          
          {filteredProducts && filteredProducts.length > 0 ? (
            <div className="hd-unified-card-content">
              {viewMode === 'grid' ? renderGridView() : renderListView()}
            </div>
          ) : (
            <div className="hd-p-12 hd-text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 hd-bg-secondary hd-rounded-full hd-m-4">
                <Package className="h-8 w-8 hd-text-secondary" />
              </div>
              <h3 className="hd-heading-5 hd-m-2">No products found</h3>
              <p className="hd-body-small hd-m-6">
                {searchQuery || categoryFilter !== 'all' || statusFilter !== 'all'
                  ? 'Try adjusting your filters to see more products.'
                  : 'Get started by adding your first product.'}
              </p>
              <Link to="/products/new" className="hd-unified-btn hd-unified-btn-primary">
                <Plus className="h-5 w-5 mr-2" />
                Add Product
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
