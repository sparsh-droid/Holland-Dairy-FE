import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  ChevronDown,
  Package,
  TrendingUp,
  AlertCircle,
  X,
  Save
} from 'lucide-react';
import { CompetitorProduct, Competitor } from '@/types/competitor';
import { getCompetitorProducts, mockCompetitors } from '@/mock/competitor';
import Modal from '@/components/ui/modal';

const MarketResearch: React.FC = () => {
  const [products, setProducts] = useState<CompetitorProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<CompetitorProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCompetitor, setSelectedCompetitor] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<CompetitorProduct | null>(null);
  const [newProduct, setNewProduct] = useState({
    productName: '',
    competitorId: '',
    category: '',
    unitSize: '',
    price: 0,
    currency: 'ETB',
    availabilityStatus: 'available' as const,
    description: ''
  });

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory, selectedCompetitor]);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const data = await getCompetitorProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.competitor.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (selectedCompetitor !== 'all') {
      filtered = filtered.filter(product => product.competitorId === selectedCompetitor);
    }

    setFilteredProducts(filtered);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return (
          <span className="hd-unified-badge hd-unified-badge-success">
            Available
          </span>
        );
      case 'out_of_stock':
        return (
          <span className="hd-unified-badge hd-unified-badge-error">
            Out of Stock
          </span>
        );
      case 'discontinued':
        return (
          <span className="hd-unified-badge hd-unified-badge-neutral">
            Discontinued
          </span>
        );
      default:
        return null;
    }
  };

  const handleAddProduct = () => {
    setNewProduct({
      productName: '',
      competitorId: '',
      category: '',
      unitSize: '',
      price: 0,
      currency: 'ETB',
      availabilityStatus: 'available',
      description: ''
    });
    setShowAddModal(true);
  };

  const handleSaveProduct = () => {
    if (!newProduct.productName || !newProduct.competitorId || !newProduct.category) {
      alert('Please fill in all required fields');
      return;
    }

    const competitor = mockCompetitors.find(c => c.id === newProduct.competitorId);
    if (!competitor) return;

    const productToAdd: CompetitorProduct = {
      id: `CP${Date.now()}`,
      competitorId: newProduct.competitorId,
      competitor: competitor,
      productName: newProduct.productName,
      category: newProduct.category,
      unitSize: newProduct.unitSize,
      price: newProduct.price,
      currency: newProduct.currency,
      availabilityStatus: newProduct.availabilityStatus,
      description: newProduct.description,
      lastUpdated: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    setProducts([...products, productToAdd]);
    setShowAddModal(false);
  };

  const categories = [...new Set(products.map(p => p.category))];
  const competitors = [...new Set(products.map(p => ({ id: p.competitorId, name: p.competitor.name })))];

  return (
    <div className="hd-unified-card-content">
      {/* Unified Header */}
      <div className="hd-flex hd-items-center hd-justify-between hd-m-6">
        <div>
          <h2 className="hd-heading-4">Market Research</h2>
          <p className="hd-body-small hd-m-1">
            Track competitor products, pricing, and availability
          </p>
        </div>
        <button
          onClick={handleAddProduct}
          className="hd-unified-btn hd-unified-btn-primary"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </button>
      </div>

      {/* Unified Filters */}
      <div className="hd-unified-filters">
        <div className="hd-unified-filters-grid">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
            </div>
            <input
              type="text"
              placeholder="Search products or competitors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="hd-unified-form-input pl-12"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="hd-unified-form-input"
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          <select
            value={selectedCompetitor}
            onChange={(e) => setSelectedCompetitor(e.target.value)}
            className="hd-unified-form-input"
          >
            <option value="all">All Competitors</option>
            {competitors.map(competitor => (
              <option key={competitor.id} value={competitor.id}>{competitor.name}</option>
            ))}
          </select>

          <button className="hd-unified-btn hd-unified-btn-secondary">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Unified Products Table */}
      <div className="hd-unified-table-container">
        {isLoading ? (
          <div className="hd-unified-empty-state">
            <div className="hd-unified-empty-state-icon">
              <Package className="h-8 w-8 text-gray-400 animate-pulse" />
            </div>
            <h3 className="hd-heading-6 hd-mb-2">Loading products...</h3>
            <p className="hd-body-small">Please wait while we fetch competitor product data.</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="hd-unified-empty-state">
            <div className="hd-unified-empty-state-icon">
              <AlertCircle className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="hd-heading-6 hd-mb-2">No products found</h3>
            <p className="hd-body-small">
              {searchTerm || selectedCategory !== 'all' || selectedCompetitor !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'No competitor products have been added yet.'}
            </p>
          </div>
        ) : (
          <table className="hd-unified-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Competitor</th>
                <th>Category</th>
                <th>Unit Size</th>
                <th>Price</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="hd-flex hd-items-center">
                      <div className="hd-flex-shrink-0 w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg hd-flex hd-items-center hd-justify-center">
                        <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="hd-ml-4">
                        <div className="hd-body-medium hd-font-medium">
                          {product.productName}
                        </div>
                        {product.description && (
                          <div className="hd-caption">
                            {product.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="hd-body-medium hd-font-medium">
                      {product.competitor.name}
                    </div>
                  </td>
                  <td>
                    <span className="hd-unified-badge hd-unified-badge-info">
                      {product.category}
                    </span>
                  </td>
                  <td className="hd-body-small">
                    {product.unitSize}
                  </td>
                  <td>
                    <div className="hd-body-small hd-font-semibold">
                      {product.currency} {product.price.toFixed(2)}
                    </div>
                  </td>
                  <td>
                    {getStatusBadge(product.availabilityStatus)}
                  </td>
                  <td className="hd-caption">
                    {new Date(product.lastUpdated).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="hd-flex hd-items-center hd-justify-end hd-space-x-2">
                      <button
                        onClick={() => setEditingProduct(product)}
                        className="hd-unified-btn-icon hd-unified-btn-icon-primary"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="hd-unified-btn-icon hd-unified-btn-icon-error">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Unified Summary Stats */}
      <div className="hd-unified-kpi-grid">
        <div className="hd-unified-kpi-card hd-unified-kpi-card-info">
          <div className="hd-unified-kpi-card-icon">
            <Package className="h-4 w-4" />
          </div>
          <div className="hd-unified-kpi-card-content">
            <p className="hd-unified-kpi-card-label">Total Products</p>
            <p className="hd-unified-kpi-card-value">{filteredProducts.length}</p>
          </div>
        </div>

        <div className="hd-unified-kpi-card hd-unified-kpi-card-success">
          <div className="hd-unified-kpi-card-icon">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div className="hd-unified-kpi-card-content">
            <p className="hd-unified-kpi-card-label">Available</p>
            <p className="hd-unified-kpi-card-value">
              {filteredProducts.filter(p => p.availabilityStatus === 'available').length}
            </p>
          </div>
        </div>

        <div className="hd-unified-kpi-card hd-unified-kpi-card-warning">
          <div className="hd-unified-kpi-card-icon">
            <AlertCircle className="h-4 w-4" />
          </div>
          <div className="hd-unified-kpi-card-content">
            <p className="hd-unified-kpi-card-label">Out of Stock</p>
            <p className="hd-unified-kpi-card-value">
              {filteredProducts.filter(p => p.availabilityStatus === 'out_of_stock').length}
            </p>
          </div>
        </div>

        <div className="hd-unified-kpi-card hd-unified-kpi-card-neutral">
          <div className="hd-unified-kpi-card-icon">
            <Eye className="h-4 w-4" />
          </div>
          <div className="hd-unified-kpi-card-content">
            <p className="hd-unified-kpi-card-label">Avg Price</p>
            <p className="hd-unified-kpi-card-value">
              ETB {filteredProducts.length > 0 ? (filteredProducts.reduce((sum, p) => sum + p.price, 0) / filteredProducts.length).toFixed(2) : '0.00'}
            </p>
          </div>
        </div>
      </div>
  
      {/* Unified Add Product Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Competitor Product"
        size="lg"
      >
        <div className="hd-unified-form-container">
          <div className="hd-unified-form-grid">
            <div>
              <label className="hd-unified-form-label">
                Product Name *
              </label>
              <input
                type="text"
                value={newProduct.productName}
                onChange={(e) => setNewProduct({ ...newProduct, productName: e.target.value })}
                placeholder="Enter product name"
                className="hd-unified-form-input"
                required
              />
            </div>

            <div>
              <label className="hd-unified-form-label">
                Competitor *
              </label>
              <select
                value={newProduct.competitorId}
                onChange={(e) => setNewProduct({ ...newProduct, competitorId: e.target.value })}
                className="hd-unified-form-input"
                required
              >
                <option value="">Select competitor...</option>
                {mockCompetitors.map(competitor => (
                  <option key={competitor.id} value={competitor.id}>{competitor.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="hd-unified-form-label">
                Category *
              </label>
              <input
                type="text"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                placeholder="e.g., Milk, Yogurt, Cheese"
                className="hd-unified-form-input"
                required
              />
            </div>

            <div>
              <label className="hd-unified-form-label">
                Unit Size
              </label>
              <input
                type="text"
                value={newProduct.unitSize}
                onChange={(e) => setNewProduct({ ...newProduct, unitSize: e.target.value })}
                placeholder="e.g., 1L, 500g, 250ml"
                className="hd-unified-form-input"
              />
            </div>

            <div>
              <label className="hd-unified-form-label">
                Price (ETB)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                className="hd-unified-form-input"
              />
            </div>

            <div>
              <label className="hd-unified-form-label">
                Availability Status
              </label>
              <select
                value={newProduct.availabilityStatus}
                onChange={(e) => setNewProduct({ ...newProduct, availabilityStatus: e.target.value as any })}
                className="hd-unified-form-input"
              >
                <option value="available">Available</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="discontinued">Discontinued</option>
              </select>
            </div>
          </div>

          <div>
            <label className="hd-unified-form-label">
              Description
            </label>
            <textarea
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              placeholder="Product description..."
              rows={3}
              className="hd-unified-form-input"
            />
          </div>

          <div className="hd-unified-form-actions">
            <button
              onClick={() => setShowAddModal(false)}
              className="hd-unified-btn hd-unified-btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveProduct}
              className="hd-unified-btn hd-unified-btn-primary"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Product
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MarketResearch;